"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { SomicusLogo } from "@/components/somicus-logo";
import { homePath, legalPath, SECTION_IDS, type Locale, type SectionId } from "@/lib/site";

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
  const [activeSection, setActiveSection] = useState<SectionId>("top");
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = NAV_ITEMS[locale];
  const labels = LABELS[locale];

  // The active section is the last one whose top has passed the upper part of the screen.
  // This also works for the tall pinned scenes.
  useEffect(() => {
    if (mode !== "landing") return;
    let current: SectionId = "top";
    let first = true;
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let next: SectionId = "top";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) next = id;
      }
      if (next === current) {
        first = false;
        return;
      }
      current = next;
      setActiveSection(next);
      if (!first) {
        const base = homePath(locale);
        window.history.replaceState(null, "", next === "top" ? base : `${base}#${next}`);
      }
      first = false;
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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

  const langLink = (target: Locale) => (
    <Link
      href={switchHref(target)}
      hrefLang={target}
      aria-current={locale === target ? "true" : undefined}
      className={clsx(
        "px-1.5 py-2 transition-colors duration-150 hover:text-violet",
        locale === target ? "font-bold" : "font-medium",
      )}
    >
      {target.toUpperCase()}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-white/85 text-ink backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-mid focus:px-4 focus:py-2 focus:font-semibold"
      >
        {labels.skipToContent}
      </a>

      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-10">
        <a href={sectionHref("top")} aria-label={labels.homeAria} className="shrink-0 py-1">
          <SomicusLogo tone="dark" className="h-[23px]" />
        </a>

        <div className="flex items-center gap-3">
          <nav
            aria-label={labels.navAria}
            className="hidden items-center gap-1 text-[0.9375rem] font-medium lg:flex"
          >
            {items.map((item) => {
              const isActive = mode === "landing" && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={sectionHref(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={clsx(
                    "flex min-h-[38px] items-center rounded-full px-4 transition-colors duration-150",
                    item.id === "pilot"
                      ? "order-1 ml-3 bg-violet font-semibold text-white hover:bg-[#5c31bd]"
                      : isActive
                        ? "text-violet"
                        : "hover:text-violet",
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div role="group" aria-label={labels.langAria} className="-mr-1.5 flex items-center text-[1rem] max-lg:mr-0">
            {langLink("de")}
            {langLink("en")}
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? labels.menuClose : labels.menuOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full bg-fog lg:hidden"
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav id="mobile-menu" aria-label={labels.navAria} className="grid gap-1 p-3 pt-1 lg:hidden">
          {items.map((item) => (
            <a
              key={item.id}
              href={sectionHref(item.id)}
              onClick={() => setMobileOpen(false)}
              className={clsx(
                "rounded-lg px-4 py-3.5 text-[1.375rem] font-semibold tracking-[-0.02em]",
                item.id === "pilot" ? "mt-2 bg-violet text-white" : "hover:bg-lilac",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
