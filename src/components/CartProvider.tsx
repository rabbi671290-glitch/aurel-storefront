"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING,
  type GarmentType,
} from "@/lib/products";

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  size: string;
  colorName: string;
  colorHex: string;
  art: GarmentType;
  artBg: string;
  qty: number;
};

export type NewCartLine = Omit<CartLine, "key" | "qty">;

type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  freeShippingGap: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (line: NewCartLine, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "aurel:cart:v1";
const MAX_QTY = 10;
const EMPTY: CartLine[] = [];

/* ------------------------------------------------------------------
   Cart store — lives outside React so it can persist to localStorage,
   hydrate safely with useSyncExternalStore, and stay in sync across tabs.
------------------------------------------------------------------ */

const listeners = new Set<() => void>();
let cachedItems: CartLine[] | null = null;
let storageBound = false;

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.key === "string" &&
    typeof line.productId === "string" &&
    typeof line.slug === "string" &&
    typeof line.name === "string" &&
    typeof line.price === "number" &&
    typeof line.size === "string" &&
    typeof line.colorName === "string" &&
    typeof line.colorHex === "string" &&
    typeof line.art === "string" &&
    typeof line.artBg === "string" &&
    typeof line.qty === "number"
  );
}

function readStorage(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    const cleaned = parsed.filter(isCartLine).map((line) => ({
      ...line,
      qty: Math.min(MAX_QTY, Math.max(1, Math.floor(line.qty))),
    }));
    return cleaned.length ? cleaned : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getSnapshot(): CartLine[] {
  if (cachedItems === null) cachedItems = readStorage();
  return cachedItems;
}

function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function commit(next: CartLine[]) {
  cachedItems = next.length ? next : EMPTY;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedItems));
  } catch {
    // Storage may be unavailable (private mode); the cart still works in memory.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  // Keep multiple open tabs in step with one another.
  if (!storageBound) {
    storageBound = true;
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      cachedItems = readStorage();
      emit();
    });
  }

  return () => {
    listeners.delete(listener);
  };
}

function makeKey(line: NewCartLine): string {
  return `${line.productId}__${line.size}__${line.colorName}`;
}

function addToStore(line: NewCartLine, qty: number) {
  const key = makeKey(line);
  const amount = Math.min(MAX_QTY, Math.max(1, qty));
  const current = getSnapshot();
  const existing = current.find((item) => item.key === key);
  if (existing) {
    commit(
      current.map((item) =>
        item.key === key
          ? { ...item, qty: Math.min(MAX_QTY, item.qty + amount) }
          : item,
      ),
    );
  } else {
    commit([...current, { ...line, key, qty: amount }]);
  }
}

function setQtyInStore(key: string, qty: number) {
  const current = getSnapshot();
  if (qty <= 0) {
    commit(current.filter((item) => item.key !== key));
    return;
  }
  commit(
    current.map((item) =>
      item.key === key ? { ...item, qty: Math.min(MAX_QTY, qty) } : item,
    ),
  );
}

function removeFromStore(key: string) {
  commit(getSnapshot().filter((item) => item.key !== key));
}

function clearStore() {
  commit([]);
}

/* ------------------------------------------------------------------
   Provider
------------------------------------------------------------------ */

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [drawerPathname, setDrawerPathname] = useState(pathname);

  // Close the drawer when the route changes (state adjustment during render).
  if (drawerPathname !== pathname) {
    setDrawerPathname(pathname);
    setIsOpen(false);
  }

  // Lock page scroll and wire up Escape while the drawer is open.
  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add("no-scroll");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const openCart = useCallback(() => {
    setDrawerPathname(pathname);
    setIsOpen(true);
  }, [pathname]);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((line: NewCartLine, qty = 1) => {
    addToStore(line, qty);
    setIsOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setQtyInStore(key, qty);
  }, []);

  const removeItem = useCallback((key: string) => {
    removeFromStore(key);
  }, []);

  const clearCart = useCallback(() => {
    clearStore();
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((total, item) => total + item.qty, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);
    const shipping =
      subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    return {
      items,
      count,
      subtotal,
      shipping,
      freeShippingGap: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
      isOpen,
      openCart,
      closeCart,
      addItem,
      setQty,
      removeItem,
      clearCart,
    };
  }, [items, isOpen, openCart, closeCart, addItem, setQty, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
