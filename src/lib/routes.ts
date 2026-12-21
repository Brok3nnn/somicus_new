import type { Metadata } from "next";
import { COPY, type LegalId, type Locale, type PanelId } from "@/content/copy";

export type PageId = "home" | PanelId | LegalId;

const PAGE_SLUGS: Record<PageId, string> = {
  home: "",
  mission: "mission",
  workflow: "workflow",
  engine: "engine",
  security: "security",
  pilot: "pilot",
  imprint: "imprint",
  privacy: "privacy",
};

export function pagePath(locale: Locale, page: PageId): string {
  const slug = PAGE_SLUGS[page];
  if (locale === "de") {
    return slug ? `/de/${slug}` : "/de";
  }
  return slug ? `/${slug}` : "/";
}

export function buildPageMetadata(locale: Locale, page: PageId): Metadata {
  const copy = COPY[locale];
  const titles: Record<PageId, string> = {
    home: copy.meta.title,
    mission: `${copy.nav.items[0].label} · Somicus`,
    workflow: `${copy.nav.items[1].label} · Somicus`,
    engine: `${copy.nav.items[2].label} · Somicus`,
    security: `${copy.nav.items[3].label} · Somicus`,
    pilot: `${copy.nav.cta} · Somicus`,
    imprint: `${copy.legal.imprint.title} · Somicus`,
    privacy: `${copy.legal.privacy.title} · Somicus`,
  };

  const descriptions: Record<PageId, string> = {
    home: copy.meta.description,
    mission: copy.mission.body,
    workflow: copy.workflow.cases[0].statement,
    engine: copy.engine.steps[0].description,
    security: `${copy.security.titleLead} ${copy.security.titleMuted}`,
    pilot: copy.pilot.intro,
    imprint: copy.legal.imprint.intro,
    privacy: copy.legal.privacy.intro,
  };

  return {
    title: { absolute: titles[page] },
    description: descriptions[page],
    alternates: {
      canonical: pagePath(locale, page),
      languages: {
        en: pagePath("en", page),
        de: pagePath("de", page),
      },
    },
    openGraph: {
      title: titles[page],
      description: descriptions[page],
      locale: locale === "de" ? "de_AT" : "en_US",
    },
  };
}
