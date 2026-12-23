export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://www.somicus.com";

/** Central contact address displayed on the site and used as form recipient. */
export const CONTACT_EMAIL = "emmanuel@somicus.com";

/** Everyone who receives pilot requests; shown in the pilot section. */
export const PILOT_EMAILS = [CONTACT_EMAIL, "kilian@somicus.com"];

export const GOOGLE_SITE_VERIFICATION = "FqmL6h2f1I_RVUM7F0v0X_vQWwg5FKaCCxsFT46fiqQ";

export type Locale = "de" | "en";

export type SectionId = "top" | "mission" | "workflow" | "engine" | "security" | "pilot";

export const SECTION_IDS: SectionId[] = [
  "top",
  "mission",
  "workflow",
  "engine",
  "security",
  "pilot",
];

export function homePath(locale: Locale): string {
  return locale === "de" ? "/" : "/en";
}

export function legalPath(locale: Locale, doc: "imprint" | "privacy"): string {
  if (locale === "de") {
    return doc === "imprint" ? "/impressum" : "/datenschutz";
  }
  return doc === "imprint" ? "/en/imprint" : "/en/privacy";
}
