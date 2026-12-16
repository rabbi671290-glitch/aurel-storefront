"use client";

import { useState, type FormEvent } from "react";
import styles from "./newsletter.module.css";

type NewsletterProps = {
  dark?: boolean;
};

export default function Newsletter({ dark = false }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setDone(true);
  }

  if (done) {
    return (
      <p className={`${styles.success} ${dark ? styles.successDark : ""}`} role="status">
        You&apos;re on the list. Welcome to Aurel.
      </p>
    );
  }

  return (
    <form
      className={`${styles.form} ${dark ? styles.formDark : ""}`}
      onSubmit={handleSubmit}
    >
      <label htmlFor={dark ? "newsletter-dark" : "newsletter-light"} className="sr-only">
        Email address
      </label>
      <input
        id={dark ? "newsletter-dark" : "newsletter-light"}
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit">
        Subscribe
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M1 6.5h10M7 2l4.5 4.5L7 11" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    </form>
  );
}
