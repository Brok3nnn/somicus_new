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
  { homeAria: string; menuOpen: string; menuClose: string; langAria: string; navAria: string }
> = {
  de: {
    homeAria: "Somicus Startseite",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    langAria: "Sprache wählen",
    navAria: "Hauptnavigation",
  },
  en: {
    homeAria: "Somicus Home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langAria: "Select language",
    navAria: "Main navigation",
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

  // Track hero visibility -> solid header background after leaving hero
  useEffect(() => {
    if (mode !== "landing") {
      return;
    }

    const heroEl = document.getElementById("top");
    const updateScroll = () => {
      if (!heroEl) {
        setScrolled(window.scrollY > 40);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setScrolled(rect.bottom <= 72);
    };

    const frame = window.requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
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
        solidHeader
          ? "border-[#223238] bg-[#0a1012]"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href={sectionHref("top")}
          aria-label={labels.homeAria}
          className="group/logo inline-flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]"
        >
          <SomicusLogo tone="light" className="h-[21px]" />
        </a>

        {/* Desktop anchor navigation */}
        <nav aria-label={labels.navAria} className="hidden items-center gap-7 lg:flex">
          {items.map((item) => {
            const isActive = mode === "landing" && activeSection === item.id;
            const isCta = item.id === "pilot";
            return (
              <a
                key={item.id}
                href={sectionHref(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={clsx(
                  "text-[0.9375rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b72f6]",
                  isCta
                    ? isActive
                      ? "text-[#f1f5f6] underline decoration-[#9b72f6] decoration-2 underline-offset-8"
                      : "text-[#f1f5f6] hover:text-[#b698fa]"
                    : isActive
                      ? "text-[#f1f5f6] underline decoration-[#9b72f6] decoration-2 underline-offset-8"
                      : "text-[#c7d3d6] hover:text-[#f1f5f6]",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: DE / EN switcher (DE always first) + mobile menu button */}
        <div className="flex items-center gap-4">
          <div
            role="group"
            aria-label={labels.langAria}
            className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium"
          >
            <Link
              href={switchHref("de")}
              hrefLang="de"
              aria-current={locale === "de" ? "true" : undefined}
              className={clsx(
                "px-1 py-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]",
                locale === "de"
                  ? "text-[#f1f5f6] underline decoration-[#9b72f6] decoration-2 underline-offset-4"
                  : "text-[#93a7ad] hover:text-[#f1f5f6]",
              )}
            >
              DE
            </Link>
            <span aria-hidden="true" className="text-[#4a626a]">
              /
            </span>
            <Link
              href={switchHref("en")}
              hrefLang="en"
              aria-current={locale === "en" ? "true" : undefined}
              className={clsx(
                "px-1 py-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]",
                locale === "en"
                  ? "text-[#f1f5f6] underline decoration-[#9b72f6] decoration-2 underline-offset-4"
                  : "text-[#93a7ad] hover:text-[#f1f5f6]",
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
            className="inline-flex size-10 items-center justify-center border border-[#223238] bg-[#0a1012]/80 text-[#f1f5f6] transition-colors duration-150 hover:border-[#354c54] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9b72f6]"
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
          className="border-t border-[#223238] bg-[#0a1012] px-5 py-6 sm:px-8 lg:hidden"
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
                      "block py-3 text-[1.125rem] font-medium transition-colors duration-150",
                      isActive ? "text-[#f1f5f6]" : "text-[#c7d3d6] hover:text-[#f1f5f6]",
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
