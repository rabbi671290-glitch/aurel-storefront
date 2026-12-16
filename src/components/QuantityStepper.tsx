"use client";

import styles from "./quantity-stepper.module.css";

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  small?: boolean;
  label?: string;
};

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  small = false,
  label = "Quantity",
}: QuantityStepperProps) {
  return (
    <div
      className={`${styles.stepper} ${small ? styles.small : ""}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        <svg width="10" height="2" viewBox="0 0 10 2" aria-hidden="true">
          <path d="M0 1h10" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M0 5h10M5 0v10" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>
    </div>
  );
}
