import { CONTACT_EMAIL, type Locale } from "@/lib/site";

export interface LegalDocument {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCS: Record<Locale, Record<"imprint" | "privacy", LegalDocument>> = {
  de: {
    imprint: {
      title: "Impressum",
      updated: "Stand: Dezember 2026",
      intro: "Angaben gemäß § 5 ECG und Offenlegung gemäß § 25 Mediengesetz.",
      sections: [
        {
          heading: "Medieninhaber & Kontakt",
          body: `Bálint Vitán · Sonnenallee 105/2/1/b, 1220 Wien, Österreich\nE-Mail: vitanbalint@gmail.com, ${CONTACT_EMAIL}\nWebsite: www.somicus.com`,
        },
        {
          heading: "Ausrichtung",
          body: "Informationen über Somicus, ein Softwareprojekt für Automatisierungs- und Integrationsinfrastruktur für bestehende Unternehmenssoftware.",
        },
        {
          heading: "Haftung & Marken",
          body: "Inhalte werden sorgfältig erstellt, ohne Gewähr für Vollständigkeit oder Aktualität. Genannte Softwarenamen sind Marken der jeweiligen Rechteinhaber und dienen ausschließlich der fachlichen Einordnung.",
        },
      ],
    },
    privacy: {
      title: "Datenschutz",
      updated: "Stand: Dezember 2026",
      intro: "Diese Website setzt keine Werbe-Tracker und keine Cookies von Drittanbietern.",
      sections: [
        {
          heading: "Verantwortlicher",
          body: `Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Wien, Österreich\nE-Mail: vitanbalint@gmail.com, ${CONTACT_EMAIL}`,
        },
        {
          heading: "Hosting & Analyse",
          body: "Bereitstellung über Vercel Inc. (EU / Frankfurt) mit technisch notwendigen Zugriffslogs (Art. 6 Abs. 1 lit. f DSGVO) und cookieloser Vercel Web Analytics.",
        },
        {
          heading: "Kontaktanfragen & Rechte",
          body: "Wenn Sie uns per E-Mail oder über das Formular schreiben, verarbeiten wir Ihre Angaben (Name, E-Mail-Adresse, genutzte Software und Beschreibung der Aufgabe) ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b/f DSGVO). Formularanfragen werden über Vercel übertragen und mit dem Versanddienst Brevo (Frankreich) an unser Postfach zugestellt. Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch sowie Beschwerde bei der Österreichischen Datenschutzbehörde (www.dsb.gv.at).",
        },
      ],
    },
  },
  en: {
    imprint: {
      title: "Imprint",
      updated: "As of: December 2026",
      intro: "Information pursuant to § 5 Austrian ECG and § 25 Austrian Media Act.",
      sections: [
        {
          heading: "Media Owner & Contact",
          body: `Bálint Vitán · Sonnenallee 105/2/1/b, 1220 Vienna, Austria\nEmail: vitanbalint@gmail.com, ${CONTACT_EMAIL}\nWebsite: www.somicus.com`,
        },
        {
          heading: "Purpose",
          body: "Information about Somicus, a software project building automation and integration infrastructure for existing enterprise software.",
        },
        {
          heading: "Liability & Trademarks",
          body: "Content is prepared with care without guarantee of completeness or currency. Referenced software names are trademarks of their respective owners without affiliation.",
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      updated: "As of: December 2026",
      intro: "This website uses no advertising trackers and sets no third-party cookies.",
      sections: [
        {
          heading: "Controller",
          body: `Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Vienna, Austria\nEmail: vitanbalint@gmail.com, ${CONTACT_EMAIL}`,
        },
        {
          heading: "Hosting & Analytics",
          body: "Hosted via Vercel Inc. (EU Frankfurt) with technically necessary access logs (Art. 6(1)(f) GDPR) and cookieless Vercel Web Analytics.",
        },
        {
          heading: "Inquiries & Rights",
          body: "When you write to us by email or through the form, we process your details (name, email address, software used and description of the task) solely to handle your inquiry (Art. 6(1)(b)/(f) GDPR). Form requests are transmitted via Vercel and delivered to our mailbox by the email service Brevo (France). You have rights of access, rectification, erasure, restriction, objection, and complaint with the Austrian Data Protection Authority (www.dsb.gv.at).",
        },
      ],
    },
  },
};
