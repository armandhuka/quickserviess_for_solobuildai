"use client";

import Link from "next/link";
import Script from "next/script";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  SERVICE_CATEGORIES,
  type CategoryId,
  type ServiceItem,
} from "@/data/services";

type FilterOption = "all" | CategoryId;
type SubmitMode = "payment" | "enquiry";

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => void;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, cb: () => void) => void;
    };
  }
}

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All (32)" },
  { id: "digital-presence", label: "01 Digital Presence" },
  { id: "business-operations", label: "02 Operations" },
  { id: "sales-marketing", label: "03 Sales & Marketing" },
  { id: "ai-automation", label: "04 AI & Automation" },
];

const ALL_SERVICES: ServiceItem[] = SERVICE_CATEGORIES.flatMap(
  (cat) => cat.items
);

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function OrderBuilder() {
  const searchParams = useSearchParams();
  const initialServiceId = searchParams.get("service");

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (
      initialServiceId &&
      ALL_SERVICES.some((s) => s.id === initialServiceId)
    ) {
      return [initialServiceId];
    }
    return [];
  });

  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [submitMode, setSubmitMode] = useState<SubmitMode>("payment");

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [enquirySent, setEnquirySent] = useState(false);
  const [paymentReceipt, setPaymentReceipt] = useState<{
    paymentId: string;
    orderId: string;
  } | null>(null);

  const selectedServices = useMemo(
    () => ALL_SERVICES.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const totalAmount = useMemo(
    () => selectedServices.reduce((sum, item) => sum + item.amountInr, 0),
    [selectedServices]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICE_CATEGORIES.filter(
      (cat) => activeFilter === "all" || cat.id === activeFilter
    )
      .map((cat) => ({
        ...cat,
        items: q
          ? cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.benefit.toLowerCase().includes(q)
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeFilter, searchQuery]);

  function toggleService(id: string) {
    setErrorMessage(null);
    setEnquirySent(false);
    setPaymentReceipt(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handlePaymentFlow() {
    if (!window.Razorpay) {
      setErrorMessage(
        "Payment script is still loading. Please try again in a moment."
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setEnquirySent(false);
    setPaymentReceipt(null);

    try {
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceIds: selectedIds,
          customer: { fullName, businessName, whatsapp, email, notes },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data?.error || "Unable to start payment.");
        setIsLoading(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "SoloBuild AI",
        description: `${selectedServices.length} Business Setup${
          selectedServices.length > 1 ? "s" : ""
        }`,
        order_id: data.orderId,
        prefill: {
          name: fullName,
          email,
          contact: whatsapp,
        },
        theme: { color: "#0066FF" },
        handler: async (response: RazorpayResponse) => {
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified) {
              setErrorMessage(
                verifyData?.error || "Payment verification failed."
              );
            } else {
              setPaymentReceipt({
                paymentId: verifyData.paymentId,
                orderId: verifyData.orderId,
              });
            }
          } catch {
            setErrorMessage("Payment verification failed. Please contact us.");
          } finally {
            setIsLoading(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false);
          },
        },
      });

      rzp.on("payment.failed", () => {
        setErrorMessage("Payment failed or was cancelled. Please try again.");
        setIsLoading(false);
      });

      rzp.open();
    } catch {
      setErrorMessage("Network error while starting payment. Please try again.");
      setIsLoading(false);
    }
  }

  function handleEnquiryFlow() {
    setErrorMessage(null);
    setPaymentReceipt(null);

    const recipient =
      process.env.NEXT_PUBLIC_ENQUIRY_EMAIL || "hello@solobuildai.com";
    const subject = `New Enquiry: ${fullName} (${businessName}) — ${formatInr(totalAmount)}`;

    const serviceLines = selectedServices
      .map((s, idx) => `${idx + 1}. ${s.name} — ${s.price} (${s.sla})`)
      .join("\n");

    const body = [
      "Hello SoloBuild AI Team,",
      "",
      "I would like to enquire about the following business setup services:",
      "",
      `Selected Services (${selectedServices.length}):`,
      serviceLines,
      "",
      `Estimated Total: ${formatInr(totalAmount)}`,
      "",
      "Client Details:",
      `Name: ${fullName}`,
      `Business: ${businessName}`,
      `WhatsApp: ${whatsapp}`,
      `Email: ${email}`,
      ...(notes.trim() ? ["", `Notes / Requirements:\n${notes.trim()}`] : []),
    ].join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setEnquirySent(true);
  }

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (selectedServices.length === 0 || isLoading) return;

    if (submitMode === "payment") {
      await handlePaymentFlow();
    } else {
      handleEnquiryFlow();
    }
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col gap-3">
        {/* Top Bento Bar */}
        <div className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-primary-text hover:underline w-fit"
            >
              ← Back to Services
            </Link>
            <h1 className="font-headline text-2xl md:text-3xl font-bold tracking-[-0.03em] text-light-on-surface dark:text-dark-on-surface">
              Select Your Business Setups
            </h1>
            <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Choose one or more services below — send an enquiry or proceed
              directly to payment.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 px-4 py-2.5 text-right">
              <span className="block font-mono text-[11px] uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Selected
              </span>
              <span className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {selectedServices.length}{" "}
                <span className="text-sm font-normal text-primary-text">
                  ({formatInr(totalAmount)})
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          {/* Left: All 32 Services Selector */}
          <section className="lg:col-span-7 rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-5 md:p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search services (e.g. WhatsApp, CRM, Chatbot, Dashboard)..."
                aria-label="Search services"
                className="w-full rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-4 py-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />

              <div
                role="group"
                aria-label="Filter services by category"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(option.id)}
                      className={
                        isActive
                          ? "px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label text-xs font-medium transition-colors cursor-pointer"
                          : "px-3.5 py-1.5 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface border border-light-outline dark:border-white/10 font-label text-xs font-medium transition-colors cursor-pointer"
                      }
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="rounded-xl border border-light-outline dark:border-white/10 p-8 text-center">
                <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  No services match &ldquo;{searchQuery}&rdquo;.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {filteredCategories.map((category) => (
                  <div key={category.id} className="flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-light-outline dark:border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-primary-text">
                          {category.code}
                        </span>
                        <h2 className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {category.title}
                        </h2>
                      </div>
                      <span className="font-mono text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {category.items.length} SETUPS
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {category.items.map((item) => {
                        const isSelected = selectedIds.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleService(item.id)}
                            aria-pressed={isSelected}
                            className={`text-left rounded-xl p-3.5 border transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              isSelected
                                ? "border-primary bg-primary/10 dark:bg-primary/15"
                                : "border-light-outline dark:border-white/10 bg-light-surface-elevated dark:bg-dark-surface-elevated/90 hover:border-primary/60"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-col gap-1">
                                <span className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                                  {item.name}
                                </span>
                                <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                  {item.benefit}
                                </span>
                              </div>
                              <span
                                aria-hidden="true"
                                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isSelected
                                    ? "bg-primary border-primary text-on-primary"
                                    : "border-light-outline-subtle dark:border-white/20"
                                }`}
                              >
                                {isSelected && (
                                  <svg
                                    className="w-3.5 h-3.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  >
                                    <path d="M20 6 9 17l-5-5" />
                                  </svg>
                                )}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline dark:border-white/10">
                              <span className="font-headline text-sm font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                                {item.price}
                              </span>
                              <span className="font-mono text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                                {item.sla}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Right: Sticky Summary, Enquiry & Direct Payment */}
          <aside className="lg:col-span-5 lg:sticky lg:top-4 rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-5 md:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline dark:border-white/10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary-text">
                  YOUR SELECTION
                </span>
                <h2 className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
                  Order &amp; Enquiry Summary
                </h2>
              </div>
              {selectedServices.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIds([]);
                    setErrorMessage(null);
                    setEnquirySent(false);
                    setPaymentReceipt(null);
                  }}
                  className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>

            {selectedServices.length === 0 ? (
              <div className="rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-dashed border-light-outline dark:border-white/15 p-5 text-center">
                <p className="font-body text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  Select one or more services from the left to continue with
                  enquiry or payment.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
                {selectedServices.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-xs font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                        {item.name}
                      </p>
                      <span className="font-mono text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                        {item.sla}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="font-headline text-sm font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="w-6 h-6 rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface flex items-center justify-center cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-light-outline dark:border-white/10">
              <span className="font-label text-sm font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Total ({selectedServices.length}{" "}
                {selectedServices.length === 1 ? "setup" : "setups"})
              </span>
              <span className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {formatInr(totalAmount)}
              </span>
            </div>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    Business Name
                  </span>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Kaya Studio"
                    className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    WhatsApp Number
                  </span>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+91 98201 44510"
                    className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@kayastudio.in"
                    className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Notes / Requirements{" "}
                  <span className="text-light-on-surface-muted dark:text-dark-on-surface-muted font-normal">
                    (Optional)
                  </span>
                </span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific details or questions..."
                  className="rounded-lg bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 text-light-on-surface dark:text-dark-on-surface font-body text-sm px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                />
              </label>

              {errorMessage && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-400">
                  {errorMessage}
                </div>
              )}

              {paymentReceipt && (
                <div className="rounded-xl bg-success/15 border border-success/40 p-3 flex items-start gap-2.5">
                  <svg
                    className="w-5 h-5 text-success shrink-0 mt-0.5"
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
                  <div className="font-body text-xs text-light-on-surface dark:text-dark-on-surface">
                    <p className="font-semibold">
                      Payment verified! Your setup order is confirmed.
                    </p>
                    <p className="font-mono text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                      Payment ID: {paymentReceipt.paymentId}
                    </p>
                  </div>
                </div>
              )}

              {enquirySent && (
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
                    Gmail opened with your custom enquiry message for{" "}
                    {selectedServices.length} setup(s). Just click Send in
                    Gmail!
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="submit"
                  disabled={selectedServices.length === 0 || isLoading}
                  onClick={() => setSubmitMode("payment")}
                  className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary-hover disabled:opacity-45 disabled:pointer-events-none text-on-primary px-5 py-3 rounded-lg font-label text-sm font-semibold transition-colors cursor-pointer"
                >
                  {isLoading && submitMode === "payment"
                    ? "Opening Payment…"
                    : `Proceed to Pay ${formatInr(totalAmount)} →`}
                </button>

                <button
                  type="submit"
                  disabled={selectedServices.length === 0 || isLoading}
                  onClick={() => setSubmitMode("enquiry")}
                  className="w-full inline-flex items-center justify-center bg-light-surface-elevated dark:bg-dark-surface-elevated hover:bg-light-outline dark:hover:bg-dark-outline disabled:opacity-45 disabled:pointer-events-none text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-white/15 px-5 py-2.5 rounded-lg font-label text-sm font-semibold transition-colors cursor-pointer"
                >
                  {isLoading && submitMode === "enquiry"
                    ? "Sending Enquiry…"
                    : "Send Enquiry Instead →"}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-1 text-light-on-surface-muted dark:text-dark-on-surface-muted">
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
                <span className="font-mono text-[11px]">
                  Secure online payment · UPI, Cards, NetBanking supported
                </span>
              </div>
            </form>
          </aside>
        </div>
      </div>
    </>
  );
}
