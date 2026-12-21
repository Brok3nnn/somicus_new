"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { COPY, type Locale } from "@/content/copy";
import { pagePath, type PageId } from "@/lib/routes";
import { SomicusLogo } from "@/components/somicus-logo";

export function SiteShell({
  locale,
  activePage,
  children,
}: {
  locale: Locale;
  activePage: PageId;
  children: ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = COPY[locale];
  const isHome = activePage === "home";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#0a0a0a] text-white">
      {/* Full-bleed atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {isHome ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-bg.jpg"
              alt=""
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-center"
            />
            <div className="hero-vignette absolute inset-0" />
          </>
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(65% 42% at 50% 0%, rgba(78, 98, 101, 0.16) 0%, rgba(10, 10, 10, 0) 100%), #0a0a0a",
            }}
          />
        )}
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Single-viewport non-scrolling layout */}
      <div className="relative z-10 flex h-dvh w-full flex-col justify-between">
        {/* Weightless Floating Top Navigation Bar (1:1 reference spacing) */}
        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between px-6 md:justify-center md:px-10">
          <div className="flex w-full items-center justify-between md:w-auto md:gap-9">
            <Link
              href={pagePath(locale, "home")}
              aria-label={copy.nav.homeAria}
              aria-current={isHome ? "page" : undefined}
              className="group/logo inline-flex items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SomicusLogo tone="light" className="h-[22px]" />
            </Link>

            {/* Desktop center navigation links */}
            <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
              {copy.nav.items.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <Link
                    key={item.id}
                    href={pagePath(locale, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={clsx(
                      "text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                      isActive
                        ? "text-white"
                        : isHome
                          ? "text-[#dedede] hover:text-white"
                          : "text-[#858585] hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop right cluster: weightless DE / EN + Pilot */}
            <div className="hidden items-center gap-7 md:flex">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium"
              >
                <Link
                  href={pagePath("de", activePage)}
                  hrefLang="de"
                  aria-current={locale === "de" ? "true" : undefined}
                  className={clsx(
                    "transition-colors",
                    locale === "de"
                      ? "text-white"
                      : isHome
                        ? "text-white/55 hover:text-white"
                        : "text-[#6b6b6b] hover:text-white",
                  )}
                >
                  DE
                </Link>
                <span aria-hidden="true" className="text-white/25">
                  /
                </span>
                <Link
                  href={pagePath("en", activePage)}
                  hrefLang="en"
                  aria-current={locale === "en" ? "true" : undefined}
                  className={clsx(
                    "transition-colors",
                    locale === "en"
                      ? "text-white"
                      : isHome
                        ? "text-white/55 hover:text-white"
                        : "text-[#6b6b6b] hover:text-white",
                  )}
                >
                  EN
                </Link>
              </div>

              <Link
                href={pagePath(locale, "pilot")}
                aria-current={activePage === "pilot" ? "page" : undefined}
                className={clsx(
                  "text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                  activePage === "pilot" ? "text-white" : "text-white/90 hover:text-white",
                )}
              >
                {copy.nav.cta}
              </Link>
            </div>

            {/* Mobile right cluster */}
            <div className="flex items-center gap-3 md:hidden">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium"
              >
                <Link
                  href={pagePath("de", activePage)}
                  hrefLang="de"
                  className={locale === "de" ? "text-white" : "text-white/50"}
                >
                  DE
                </Link>
                <span aria-hidden="true" className="text-white/25">
                  /
                </span>
                <Link
                  href={pagePath("en", activePage)}
                  hrefLang="en"
                  className={locale === "en" ? "text-white" : "text-white/50"}
                >
                  EN
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={copy.nav.menuOpen}
                className="flex size-9 items-center justify-center text-white/90 transition hover:text-white"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Dedicated Page Canvas */}
        <main
          className={clsx(
            "relative z-20 flex min-h-0 flex-1 flex-col items-center px-6 md:px-10",
            isHome
              ? "overflow-hidden"
              : "subtle-scroll overflow-y-auto overscroll-contain md:justify-center md:overflow-hidden",
          )}
        >
          {children}
        </main>

        {/* Quiet Bottom Micro-Bar */}
        <footer className="relative z-20 flex h-12 shrink-0 items-center justify-center px-6 text-[0.75rem] text-white/40">
          <div className="flex items-center gap-4">
            <span>{copy.footer.location}</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <Link
              href={pagePath(locale, "imprint")}
              aria-current={activePage === "imprint" ? "page" : undefined}
              className={clsx(
                "transition-colors hover:text-white/90",
                activePage === "imprint" && "text-white",
              )}
            >
              {copy.footer.imprint}
            </Link>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <Link
              href={pagePath(locale, "privacy")}
              aria-current={activePage === "privacy" ? "page" : undefined}
              className={clsx(
                "transition-colors hover:text-white/90",
                activePage === "privacy" && "text-white",
              )}
            >
              {copy.footer.privacy}
            </Link>
          </div>
        </footer>
      </div>

      {/* Fullscreen Mobile Navigation */}
      {mobileMenuOpen ? (
        <div className="animate-panel-in fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#0a0a0a]/96 px-6 py-8 backdrop-blur-xl md:hidden">
          <div className="flex w-full items-center justify-between">
            <Link
              href={pagePath(locale, "home")}
              onClick={() => setMobileMenuOpen(false)}
              aria-label={copy.nav.homeAria}
            >
              <SomicusLogo tone="light" className="h-[22px]" />
            </Link>
            <div className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium">
              <Link
                href={pagePath("de", activePage)}
                onClick={() => setMobileMenuOpen(false)}
                className={locale === "de" ? "text-white" : "text-[#7a7a7a]"}
              >
                DE
              </Link>
              <span className="text-white/25">/</span>
              <Link
                href={pagePath("en", activePage)}
                onClick={() => setMobileMenuOpen(false)}
                className={locale === "en" ? "text-white" : "text-[#7a7a7a]"}
              >
                EN
              </Link>
            </div>
          </div>

          <nav aria-label="Mobile" className="flex flex-col items-center gap-6">
            {copy.nav.items.map((item) => (
              <Link
                key={item.id}
                href={pagePath(locale, item.id)}
                onClick={() => setMobileMenuOpen(false)}
                className={clsx(
                  "font-display text-[1.75rem] font-normal tracking-[-0.03em] transition hover:text-white",
                  activePage === item.id ? "text-white" : "text-[#dedede]",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={pagePath(locale, "pilot")}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 rounded-full bg-[#ededed] px-6 py-2.5 text-[0.9375rem] font-medium text-[#0a0a0a] transition hover:bg-white"
            >
              {copy.nav.cta}
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={copy.nav.menuClose}
            className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white/85 transition hover:border-white/35 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
