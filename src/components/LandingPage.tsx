"use client";

import Link from "next/link";
import { useState } from "react";
import {
  HOW_IT_WORKS_STEPS,
  SERVICE_CATEGORIES,
  type CategoryId,
} from "@/data/services";

type FilterOption = "all" | CategoryId;

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All Services (32)" },
  { id: "digital-presence", label: "01 Digital Presence (8)" },
  { id: "business-operations", label: "02 Business Operations (8)" },
  { id: "sales-marketing", label: "03 Sales & Marketing (8)" },
  { id: "ai-automation", label: "04 AI & Automation (8)" },
];

export function LandingPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  function handleCategoryNavClick() {
    setActiveFilter("all");
  }

  const visibleCategories =
    activeFilter === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-col gap-3">
      <main className="flex flex-col gap-3">
        {/* 1. HERO SECTION (BENTO CARD) */}
        <section
          id="hero"
          className="relative overflow-hidden rounded-2xl border border-light-outline dark:border-white/12 bg-dark-surface px-6 py-12 md:px-12 md:py-16"
        >
          <div
            aria-hidden="true"
            className="hero-architectural-grid absolute inset-0 opacity-60 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-dark-background/90 via-dark-background/85 to-dark-background/95 pointer-events-none"
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">
              READY-TO-DEPLOY BUSINESS SYSTEMS
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[66px] font-extrabold tracking-[-0.04em] uppercase text-on-primary text-balance">
              <span>LAUNCH FASTER.</span>
              <br />
              <span className="text-primary">SCALE SMARTER.</span>
            </h1>
            <p className="font-body text-base text-dark-on-surface-muted max-w-prose text-pretty">
              Done-for-you digital infrastructure, operations dashboards, and AI
              automation setups — delivered in 24 to 48 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <span className="font-mono text-xs text-dark-on-surface-muted bg-dark-surface/80 border border-white/10 px-3 py-1.5 rounded-lg">
                {"// 24–48 Hour Delivery"}
              </span>
              <span className="font-mono text-xs text-dark-on-surface-muted bg-dark-surface/80 border border-white/10 px-3 py-1.5 rounded-lg">
                {"// Fixed Transparent Pricing"}
              </span>
              <span className="font-mono text-xs text-dark-on-surface-muted bg-dark-surface/80 border border-white/10 px-3 py-1.5 rounded-lg">
                {"// Instant Online Checkout"}
              </span>
            </div>
          </div>
        </section>

        {/* 3. ALL 32 QUICK SERVICES — CATEGORIZED CATALOG */}
        <section
          id="all-services"
          className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-6 flex flex-col gap-6"
        >
          <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">
                SERVICE CATALOG
              </span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-[-0.03em] text-light-on-surface dark:text-dark-on-surface">
                Ready-to-Deploy Business Setups
              </h2>
            </div>

            {/* Category Filter Pills */}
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
                        ? "px-4 py-2 rounded-full bg-primary text-on-primary font-label text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        : "px-4 py-2 rounded-full bg-light-surface-elevated dark:bg-dark-surface-elevated text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface border border-light-outline dark:border-white/10 font-label text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                    }
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </header>

          {/* Categorized Sub-grids */}
          <div className="flex flex-col gap-8">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                id={`cat-${category.id}`}
                className="flex flex-col gap-4 scroll-mt-24"
              >
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-light-outline dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium text-primary-text">
                      {category.code}
                    </span>
                    <h3 className="font-headline text-lg font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {category.items.length} SETUPS
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
                  {category.items.map((item) => (
                    <Link
                      key={item.id}
                      href={`/order?service=${item.id}`}
                      className="group bg-light-surface-elevated dark:bg-dark-surface-elevated/90 border border-light-outline dark:border-white/10 hover:border-primary dark:hover:border-primary rounded-xl p-4 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary h-full"
                    >
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-text truncate">
                            {category.microLabel}
                          </span>
                          <span className="font-mono text-[11px] bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-white/10 text-light-on-surface-muted dark:text-dark-on-surface-muted px-2.5 py-0.5 rounded-full shrink-0">
                            {item.sla}
                          </span>
                        </div>

                        <div className="flex flex-col gap-1">
                          <h4 className="font-title text-[15px] leading-[21px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                            {item.name}
                          </h4>
                          <p className="font-body text-[13px] leading-[19px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                            {item.benefit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline dark:border-white/10">
                        <span className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                          {item.price}
                        </span>
                        <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-white/10 group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary font-label text-xs font-medium text-primary-text transition-colors shrink-0">
                          Buy Now →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Disclaimer Bar */}
          <div className="rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 px-4 py-3 flex items-center gap-3">
            <svg
              className="w-4 h-4 text-primary-text shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <p className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Third-party subscriptions, API usage, hosting and paid software are
              charged separately.
            </p>
          </div>
        </section>

        {/* 4. HOW IT WORKS (CUSTOMER-FRIENDLY BENTO) */}
        <section
          id="how-it-works"
          className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-6 flex flex-col gap-6"
        >
          <header className="flex flex-col gap-1">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">
              HOW IT WORKS
            </span>
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-[-0.03em] text-light-on-surface dark:text-dark-on-surface">
              From selection to handover in 24–48 hours.
            </h2>
          </header>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-3 p-4 rounded-xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-white/10 h-full"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-on-primary font-mono text-xs font-semibold shrink-0">
                  {item.step}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. BOTTOM BENTO TRIO */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
          {/* Left Card: Brand Positioning */}
          <article className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-6 flex flex-col justify-between gap-4 h-full">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-text">
              SOLOBUILD AI
            </span>
            <blockquote className="font-title text-lg font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface text-pretty">
              SoloBuild AI provides ready-to-deploy business systems, digital
              infrastructure and automation setups.
            </blockquote>
            <cite className="not-italic font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              — Built for fast-moving teams
            </cite>
          </article>

          {/* Middle Card: 3 Vertical-Divided Highlights */}
          <article className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md p-6 grid grid-cols-3 divide-x divide-light-outline dark:divide-white/10 items-center text-center h-full">
            <div className="px-2 flex flex-col gap-1">
              <span className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                24–48h
              </span>
              <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Delivery
              </span>
            </div>
            <div className="px-2 flex flex-col gap-1">
              <span className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                32
              </span>
              <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Fixed-Price Setups
              </span>
            </div>
            <div className="px-2 flex flex-col gap-1">
              <span className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₹999+
              </span>
              <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Starting From
              </span>
            </div>
          </article>

          {/* Right Card: Solid #0066FF Blue CTA Card */}
          <article className="rounded-2xl bg-primary text-on-primary p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-2xl font-bold text-on-primary">
                Pick. Pay. Launch.
              </h2>
              <p className="font-body text-sm text-on-primary/90 text-balance">
                Get your business system live in 24–48 hours.
              </p>
            </div>
            <a
              href="#all-services"
              className="inline-flex items-center justify-center bg-dark-background hover:bg-dark-surface text-on-primary px-5 py-3 rounded-lg font-label text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
            >
              Browse Services →
            </a>
          </article>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="rounded-2xl border border-light-outline dark:border-white/12 bg-light-surface/90 dark:bg-dark-surface/80 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#hero" className="flex items-center shrink-0">
          <span className="font-headline text-lg font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            Solo<span className="text-primary-text">Build+</span>
          </span>
        </a>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          {SERVICE_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#cat-${cat.id}`}
              onClick={handleCategoryNavClick}
              className="font-label text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
            >
              {cat.title.replace(" Setups", "")}
            </a>
          ))}
        </nav>

        <div className="flex flex-col md:items-end text-center md:text-right gap-0.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
            READY-TO-DEPLOY SYSTEMS. 24–48 HOUR DELIVERY.
          </span>
          <span className="font-body text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            © 2026 SoloBuild AI. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
