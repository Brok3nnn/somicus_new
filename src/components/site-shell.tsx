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
      {/* Full-bleed atmospheric alpine backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-bg.jpg"
          alt=""
          fetchPriority="high"
          decoding="sync"
          className={clsx(
            "h-full w-full object-cover object-center",
            isHome ? "opacity-100" : "opacity-30 blur-[2px] scale-[1.02]",
          )}
        />
        {isHome ? (
          <div className="hero-vignette absolute inset-0" />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,12,13,0.58) 0%, rgba(10,10,10,0.88) 42%, rgba(10,10,10,0.98) 100%)",
            }}
          />
        )}
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Single-viewport non-scrolling page shell */}
      <div className="relative z-10 flex h-dvh w-full flex-col justify-between">
        {/* Top Floating Centered Navigation Bar */}
        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between px-5 md:justify-center md:px-8">
          <div className="flex w-full items-center justify-between md:w-auto md:gap-8">
            <Link
              href={pagePath(locale, "home")}
              aria-label={copy.nav.homeAria}
              aria-current={isHome ? "page" : undefined}
              className="group/logo inline-flex items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <SomicusLogo tone="light" className="h-[22px]" />
            </Link>

            {/* Desktop center navigation links */}
            <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
              {copy.nav.items.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <Link
                    key={item.id}
                    href={pagePath(locale, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={clsx(
                      "relative py-1 text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                      isActive ? "text-white" : "text-[#dedede] hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={clsx(
                        "absolute inset-x-0 -bottom-0.5 h-px bg-white transition-all duration-300",
                        isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop right cluster: DE/EN switcher + Pilot link */}
            <div className="hidden items-center gap-5 md:flex">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center gap-1 rounded-full border border-white/14 bg-black/20 px-1.5 py-0.5 text-[0.75rem] font-medium backdrop-blur-md"
              >
                <Link
                  href={pagePath("de", activePage)}
                  hrefLang="de"
                  aria-current={locale === "de" ? "true" : undefined}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "de"
                      ? "bg-white/18 text-white"
                      : "text-[#bdbdbd] hover:text-white",
                  )}
                >
                  DE
                </Link>
                <Link
                  href={pagePath("en", activePage)}
                  hrefLang="en"
                  aria-current={locale === "en" ? "true" : undefined}
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "en"
                      ? "bg-white/18 text-white"
                      : "text-[#bdbdbd] hover:text-white",
                  )}
                >
                  EN
                </Link>
              </div>

              <Link
                href={pagePath(locale, "pilot")}
                aria-current={activePage === "pilot" ? "page" : undefined}
                className={clsx(
                  "relative py-1 text-[0.875rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
                  activePage === "pilot" ? "text-white" : "text-white/90 hover:text-white",
                )}
              >
                {copy.nav.cta}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute inset-x-0 -bottom-0.5 h-px bg-white transition-all duration-300",
                    activePage === "pilot" ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                  )}
                />
              </Link>
            </div>

            {/* Mobile right cluster: DE/EN + hamburger */}
            <div className="flex items-center gap-2.5 md:hidden">
              <div
                role="group"
                aria-label={copy.nav.langSwitchAria}
                className="inline-flex items-center rounded-full border border-white/16 bg-black/25 px-1 py-0.5 text-[0.75rem] font-medium backdrop-blur-md"
              >
                <Link
                  href={pagePath("de", activePage)}
                  hrefLang="de"
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "de" ? "bg-white/20 text-white" : "text-[#c4c4c4]",
                  )}
                >
                  DE
                </Link>
                <Link
                  href={pagePath("en", activePage)}
                  hrefLang="en"
                  className={clsx(
                    "rounded-full px-2 py-0.5 transition-colors",
                    locale === "en" ? "bg-white/20 text-white" : "text-[#c4c4c4]",
                  )}
                >
                  EN
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={copy.nav.menuOpen}
                className="flex size-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>

        {/* Dedicated Full-Bleed Page Content */}
        <main
          className={clsx(
            "relative z-20 flex min-h-0 flex-1 flex-col items-center px-5 md:px-10",
            isHome
              ? "overflow-hidden"
              : "subtle-scroll overflow-y-auto overscroll-contain md:justify-center md:overflow-hidden",
          )}
        >
          {children}
        </main>

        {/* Quiet Bottom Micro-Bar */}
        <footer className="relative z-20 flex h-12 shrink-0 items-center justify-center px-5 text-[0.75rem] text-white/50">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>{copy.footer.location}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <Link
              href={pagePath(locale, "imprint")}
              aria-current={activePage === "imprint" ? "page" : undefined}
              className={clsx(
                "transition-colors hover:text-white",
                activePage === "imprint" && "text-white",
              )}
            >
              {copy.footer.imprint}
            </Link>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <Link
              href={pagePath(locale, "privacy")}
              aria-current={activePage === "privacy" ? "page" : undefined}
              className={clsx(
                "transition-colors hover:text-white",
                activePage === "privacy" && "text-white",
              )}
            >
              {copy.footer.privacy}
            </Link>
          </div>
        </footer>
      </div>

      {/* Mobile Fullscreen Navigation Overlay */}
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
            <div className="inline-flex items-center rounded-full border border-white/16 px-1 py-0.5 text-[0.75rem] font-medium">
              <Link
                href={pagePath("de", activePage)}
                onClick={() => setMobileMenuOpen(false)}
                className={clsx(
                  "rounded-full px-2.5 py-0.5",
                  locale === "de" ? "bg-white/20 text-white" : "text-[#858585]",
                )}
              >
                DE
              </Link>
              <Link
                href={pagePath("en", activePage)}
                onClick={() => setMobileMenuOpen(false)}
                className={clsx(
                  "rounded-full px-2.5 py-0.5",
                  locale === "en" ? "bg-white/20 text-white" : "text-[#858585]",
                )}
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
              className="mt-2 rounded-full bg-[#ededed] px-6 py-2.5 text-[0.95rem] font-medium text-[#0a0a0a] transition hover:bg-white"
            >
              {copy.nav.cta}
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label={copy.nav.menuClose}
            className="flex size-11 items-center justify-center rounded-full border border-white/16 text-white/85 transition hover:border-white/35 hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
