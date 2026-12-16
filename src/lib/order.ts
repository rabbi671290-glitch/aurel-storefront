import type { CartLine } from "@/components/CartProvider";

export type DeliveryMethod = "standard" | "express";

export type OrderRecord = {
  id: string;
  createdAt: string;
  email: string;
  name: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  delivery: DeliveryMethod;
  items: CartLine[];
  subtotal: number;
  shipping: number;
  total: number;
};

export const ORDER_STORAGE_KEY = "aurel:last-order";
