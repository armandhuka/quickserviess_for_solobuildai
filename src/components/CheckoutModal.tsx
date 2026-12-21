"use client";

import { useEffect, useRef, useState } from "react";
import type { ServiceCategory, ServiceItem } from "@/data/services";

interface CheckoutModalProps {
  selected: { item: ServiceItem; category: ServiceCategory } | null;
  onClose: () => void;
}

export function CheckoutModal({ selected, onClose }: CheckoutModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="modal-service-title"
      aria-describedby="modal-service-meta"
      className="bg-light-surface dark:bg-dark-surface/95 backdrop-blur-md text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-white/15 rounded-2xl p-6 w-[calc(100%-2rem)] max-w-lg m-auto shadow-2xl"
    >
      {selected && (
        <>
          <header className="flex items-start justify-between gap-4 pb-4 border-b border-light-outline dark:border-white/10">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-wider text-primary-text">
                {selected.category.microLabel}
              </span>
              <h2
                id="modal-service-title"
                className="font-headline text-2xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface"
              >
                {selected.item.name}
              </h2>
              <div id="modal-service-meta" className="flex items-center gap-2.5 mt-1">
                <span className="font-mono text-xs bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface-muted dark:text-dark-on-surface-muted px-2.5 py-0.5 rounded-full">
                  {selected.item.sla}
                </span>
                <span className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {selected.item.price}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </header>

          <form onSubmit={handleSubmit} className="pt-4 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  placeholder="Aarav Mehta"
                  className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Business Name
                </span>
                <input
                  type="text"
                  required
                  placeholder="Kaya Studio"
                  className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  WhatsApp Number
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98201 44510"
                  className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Email
                </span>
                <input
                  type="email"
                  required
                  placeholder="aarav@kayastudio.in"
                  className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            {submitted && (
              <div className="rounded-xl bg-success/15 border border-success/40 p-3 flex items-center gap-2.5">
                <svg
                  className="w-5 h-5 text-success shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
                <span className="font-body text-xs text-light-on-surface dark:text-dark-on-surface">
                  Order initiated! Redirecting to secure payment…
                </span>
              </div>
            )}

            <footer className="flex flex-col gap-3 pt-4 border-t border-light-outline dark:border-white/10">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-5 py-3 rounded-lg font-label text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                Proceed to Pay {selected.item.price} →
              </button>
              <div className="flex items-center justify-center gap-2 text-light-on-surface-muted dark:text-dark-on-surface-muted">
                <svg
                  className="w-3.5 h-3.5 text-primary-text shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="font-mono text-xs">
                  Secure online payment · UPI, Cards, NetBanking supported
                </span>
              </div>
            </footer>
          </form>
        </>
      )}
    </dialog>
  );
}
