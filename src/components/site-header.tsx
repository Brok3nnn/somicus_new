"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { SomicusLogo } from "@/components/somicus-logo";
import { homePath, legalPath, type Locale, type SectionId } from "@/lib/site";

interface NavItem {
  id: Exclude<SectionId, "top">;
  label: string;
}

const NAV_ITEMS: Record<Locale, NavItem[]> = {
  de: [
    { id: "mission", label: "Mission" },
    { id: "workflow", label: "Ablauf" },
    { id: "engine", label: "Technik" },
    { id: "security", label: "Sicherheit" },
    { id: "pilot", label: "Pilotpartner werden" },
  ],
  en: [
    { id: "mission", label: "Mission" },
    { id: "workflow", label: "Workflow" },
    { id: "engine", label: "Engine" },
    { id: "security", label: "Security" },
    { id: "pilot", label: "Become a pilot partner" },
  ],
};

const LABELS: Record<
  Locale,
  {
    homeAria: string;
    menuOpen: string;
    menuClose: string;
    langAria: string;
    navAria: string;
    skipToContent: string;
  }
> = {
  de: {
    homeAria: "Somicus Startseite",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    langAria: "Sprache wählen",
    navAria: "Hauptnavigation",
    skipToContent: "Zum Inhalt springen",
  },
  en: {
    homeAria: "Somicus Home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langAria: "Select language",
    navAria: "Main navigation",
    skipToContent: "Skip to content",
  },
};

export function SiteHeader({
  locale,
  mode,
  legalDoc,
}: {
  locale: Locale;
  mode: "landing" | "legal";
  legalDoc?: "imprint" | "privacy";
}) {
  const [scrolled, setScrolled] = useState(mode === "legal");
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = NAV_ITEMS[locale];
  const labels = LABELS[locale];

  // Transparent at top over Hero; switches to solid deep obsidian as soon as the user scrolls
  useEffect(() => {
    if (mode !== "landing") return;

    const updateScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    const frame = window.requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("hashchange", updateScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("hashchange", updateScroll);
    };
  }, [mode]);

  // Active section tracking via IntersectionObserver + replaceState URL sync
  useEffect(() => {
    if (mode !== "landing") return;

    const trackedIds: SectionId[] = ["top", "mission", "workflow", "engine", "security", "pilot"];
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const initialHash = window.location.hash.replace(/^#/, "") as SectionId;
    const hasValidHash = trackedIds.includes(initialHash);
    const initFrame = hasValidHash
      ? window.requestAnimationFrame(() => setActiveSection(initialHash))
      : 0;

    const visibleRatios = new Map<SectionId, number>();
    let current: SectionId = hasValidHash ? initialHash : "top";
    let userHasScrolled = false;

    const onFirstScroll = () => {
      userHasScrolled = true;
    };
    window.addEventListener("scroll", onFirstScroll, { passive: true, once: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          visibleRatios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: SectionId = current;
        let bestScore = -1;
        for (const id of trackedIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        }

        if (bestScore > 0 && bestId !== current) {
          current = bestId;
          setActiveSection(bestId);
          if (userHasScrolled) {
            const base = homePath(locale);
            const nextUrl = bestId === "top" ? base : `${base}#${bestId}`;
            const currentFull = `${window.location.pathname}${window.location.hash}`;
            if (currentFull !== nextUrl) {
              window.history.replaceState(null, "", nextUrl);
            }
          }
        }
      },
      {
        rootMargin: "-22% 0px -50% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const el of elements) observer.observe(el);

    return () => {
      if (initFrame) window.cancelAnimationFrame(initFrame);
      observer.disconnect();
      window.removeEventListener("scroll", onFirstScroll);
    };
  }, [locale, mode]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const sectionHref = (id: SectionId) => {
    if (mode === "landing") return `#${id}`;
    const base = homePath(locale);
    return id === "top" ? base : `${base}#${id}`;
  };

  const switchHref = (targetLocale: Locale) => {
    if (mode === "legal" && legalDoc) {
      return legalPath(targetLocale, legalDoc);
    }
    const base = homePath(targetLocale);
    return activeSection !== "top" ? `${base}#${activeSection}` : base;
  };

  const solidHeader = mode === "legal" || scrolled || mobileOpen;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-150",
        solidHeader ? "border-white/[0.08] bg-[#080c0e]" : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#f3f6f7] focus:px-4 focus:py-2 focus:text-[0.875rem] focus:font-medium focus:text-[#080c0e]"
      >
        {labels.skipToContent}
      </a>

      <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href={sectionHref("top")}
          aria-label={labels.homeAria}
          className="inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          <SomicusLogo tone="light" className="h-[20px]" />
        </a>

        {/* Desktop anchor navigation */}
        <nav aria-label={labels.navAria} className="hidden items-center gap-7 lg:flex">
          {items.map((item) => {
            const isActive = mode === "landing" && activeSection === item.id;
            const isCta = item.id === "pilot";
            if (isCta) {
              return (
                <a
                  key={item.id}
                  href={sectionHref(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={clsx(
                    "rounded-full border px-4 py-1.5 text-[0.875rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]",
                    isActive
                      ? "border-[#f3f6f7] bg-[#f3f6f7] text-[#080c0e]"
                      : "border-white/25 text-[#f3f6f7] hover:border-white/55 hover:text-[#ffffff]",
                  )}
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.id}
                href={sectionHref(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={clsx(
                  "relative py-1 text-[0.875rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]",
                  isActive
                    ? "text-[#ffffff] after:absolute after:inset-x-0 after:-bottom-1 after:h-[1.5px] after:bg-[#f3f6f7]"
                    : solidHeader
                      ? "text-[#9cb0b6] hover:text-[#f3f6f7]"
                      : "text-[#dbe6e9] hover:text-[#ffffff]",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: DE / EN switcher (DE always first) + mobile menu button */}
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={labels.langAria}
            className="inline-flex items-center gap-2 text-[0.875rem]"
          >
            <Link
              href={switchHref("de")}
              hrefLang="de"
              aria-current={locale === "de" ? "true" : undefined}
              className={clsx(
                "px-1 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]",
                locale === "de"
                  ? "font-semibold text-[#ffffff]"
                  : solidHeader
                    ? "font-medium text-[#8f9fa5] hover:text-[#f3f6f7]"
                    : "font-medium text-[#bfd0d5] hover:text-[#ffffff]",
              )}
            >
              DE
            </Link>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <Link
              href={switchHref("en")}
              hrefLang="en"
              aria-current={locale === "en" ? "true" : undefined}
              className={clsx(
                "px-1 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]",
                locale === "en"
                  ? "font-semibold text-[#ffffff]"
                  : solidHeader
                    ? "font-medium text-[#8f9fa5] hover:text-[#f3f6f7]"
                    : "font-medium text-[#bfd0d5] hover:text-[#ffffff]",
              )}
            >
              EN
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? labels.menuClose : labels.menuOpen}
            className="inline-flex size-10 items-center justify-center rounded-full text-[#f3f6f7] transition-colors duration-150 hover:bg-white/[0.08] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]"
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={labels.navAria}
          className="border-t border-white/[0.08] bg-[#080c0e] px-5 py-6 sm:px-8 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = mode === "landing" && activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={sectionHref(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={clsx(
                      "block py-3 text-[1.0625rem] font-medium transition-colors duration-150",
                      isActive ? "text-[#ffffff]" : "text-[#b6c5ca] hover:text-[#ffffff]",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
