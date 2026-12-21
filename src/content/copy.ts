export type Locale = "de" | "en";

export type PanelId = "mission" | "workflow" | "engine" | "security" | "pilot";
export type LegalId = "imprint" | "privacy";

export interface WorkflowCase {
  id: string;
  label: string;
  software: string;
  flowLabel: string;
  statement: string;
  guardrail: string;
  sourceFile: string;
  fields: { key: string; value: string }[];
  status: string;
}

export interface EngineStep {
  num: string;
  title: string;
  description: string;
  cardTitle: string;
  cardSub: string;
  rows: { label: string; value: string; active?: boolean }[];
  footer: string;
}

export interface SiteCopy {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    items: { id: PanelId; label: string }[];
    cta: string;
    menuOpen: string;
    menuClose: string;
    langSwitchAria: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
  };
  footer: {
    location: string;
    imprint: string;
    privacy: string;
  };
  mission: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    body: string;
    pillars: { num: string; title: string; detail: string }[];
    cta: string;
  };
  workflow: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    cta: string;
    cases: WorkflowCase[];
  };
  engine: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    steps: EngineStep[];
  };
  security: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    principles: { title: string; detail: string }[];
    deployments: { label: string; detail: string }[];
  };
  pilot: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    intro: string;
    steps: { num: string; label: string }[];
    directLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      softwareLabel: string;
      softwarePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successBody: string;
      resetButton: string;
      errorGeneric: string;
      errorRateLimit: string;
      errorValidation: string;
    };
  };
  legal: Record<
    LegalId,
    {
      title: string;
      updated: string;
      intro: string;
      sections: { heading: string; body: string }[];
    }
  >;
}

export const COPY: Record<Locale, SiteCopy> = {
  de: {
    meta: {
      title: "Somicus · Automatisierungsinfrastruktur für bestehende Unternehmenssoftware",
      description:
        "Die wiederverwendbare Integration Engine, die bestehende Branchensoftware mit moderner Automatisierung verbindet – ohne Systemwechsel.",
    },
    nav: {
      homeAria: "Somicus Startseite",
      items: [
        { id: "mission", label: "Mission" },
        { id: "workflow", label: "Workflow" },
        { id: "engine", label: "Engine" },
        { id: "security", label: "Sicherheit" },
      ],
      cta: "Pilot anfragen",
      menuOpen: "Menü öffnen",
      menuClose: "Menü schließen",
      langSwitchAria: "Sprache wählen",
    },
    hero: {
      headlineLine1: "Automatisierung für",
      headlineLine2: "bestehende Software.",
      subheadline:
        "Die wiederverwendbare Integration Engine, die etablierte Branchensoftware mit moderner Automatisierung verbindet – ohne Systemwechsel.",
      primaryCta: "Pilot anfragen",
    },
    footer: {
      location: "Wien · Österreich",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    mission: {
      eyebrow: "Mission",
      titleLead: "Automatisierung für jedes Unternehmen.",
      titleMuted: "Unabhängig von der Software.",
      body: "Wir bauen die wiederverwendbare Ausführungsschicht für etablierte Branchensoftware. Bestehende Systeme bleiben führend – manuelle Übergänge aus E-Mails, PDFs und Portalen verschwinden.",
      pillars: [
        {
          num: "01",
          title: "Legacy First",
          detail: "Gebaut für etablierte Windows-Branchensoftware mit fehlenden oder unvollständigen Schnittstellen.",
        },
        {
          num: "02",
          title: "Infrastructure, not an agency",
          detail: "Ein gemeinsamer Kern und wiederverwendbare Adapter statt dauerhafter Einzelprojektarbeit.",
        },
        {
          num: "03",
          title: "Kontrollierte Ausführung",
          detail: "Lokal im Betrieb, überprüfbare Entwürfe statt unbeaufsichtigter Buchungen.",
        },
      ],
      cta: "Pilot anfragen",
    },
    workflow: {
      eyebrow: "Workflow",
      titleLead: "Ein logischer Ablauf,",
      titleMuted: "über verschiedene Branchensysteme.",
      cta: "Pilot anfragen",
      cases: [
        {
          id: "handwerk",
          label: "Handwerk",
          software: "Kplus · Gebäudetechnik",
          flowLabel: "E-Mail → Serviceauftragsentwurf",
          statement:
            "Wartungsanfragen aus E-Mails direkt als geprüften Serviceauftrag in Ihrer bestehenden Software vorbereiten.",
          guardrail: "Entwurf zur Freigabe — Termin und Priorisierung bleiben beim Betrieb.",
          sourceFile: "Wartungsanfrage_1160.eml",
          fields: [
            { key: "Auftraggeber", value: "Hausverwaltung West" },
            { key: "Objekt", value: "1160 Wien · Stiege 2" },
            { key: "Zeitfenster", value: "Mo–Mi, 08:00–12:00" },
          ],
          status: "Entwurf angelegt · Bereit zur Freigabe",
        },
        {
          id: "transport",
          label: "Transport",
          software: "WinDispo · Spedition",
          flowLabel: "PDF-Frachtauftrag → Transportentwurf",
          statement:
            "Relationen, Gewichte und Referenzen aus Fracht-PDFs sauber in die Dispo-Maske übertragen.",
          guardrail: "Unklare Angaben werden markiert, niemals erfunden.",
          sourceFile: "Frachtauftrag_4821.pdf",
          fields: [
            { key: "Relation", value: "4050 Traun → 80939 München" },
            { key: "Ladung", value: "12 EPAL · 6.400 kg" },
            { key: "Fixtermin", value: "Ref. SP-4821 · 07:30" },
          ],
          status: "Entwurf angelegt · Disposition prüft",
        },
        {
          id: "entsorgung",
          label: "Entsorgung",
          software: "Entsorgungs-ERP",
          flowLabel: "Containerbestellung → Lieferauftrag",
          statement:
            "Behältertyp, Abfallart und Baustellenadresse automatisch aus eingehenden Bestellungen erfassen.",
          guardrail: "Freigabe und Tourenplanung verbleiben vollständig im Team.",
          sourceFile: "Muldenbestellung_Nord.eml",
          fields: [
            { key: "Behälter", value: "7 m³ Absetzmulde" },
            { key: "Fraktion", value: "Bauschutt sortenrein" },
            { key: "Lieferort", value: "Industriestraße 18" },
          ],
          status: "Entwurf angelegt · Wartet auf Freigabe",
        },
        {
          id: "tischlerei",
          label: "Tischlerei",
          software: "orgacalc · Branchen-ERP",
          flowLabel: "Angebotsfreigabe → Auftragsentwurf",
          statement:
            "Maße, Materialien und Positionen aus Kundenanfragen strukturiert als Projektauftrag anlegen.",
          guardrail: "Jeder Entwurf bleibt direkt mit dem Originaldokument verknüpft.",
          sourceFile: "Auftrag_A2041.pdf",
          fields: [
            { key: "Referenz", value: "Angebot A-2041" },
            { key: "Ausführung", value: "Eiche geölt · 4 Positionen" },
            { key: "Zieltermin", value: "KW 14 inkl. Aufmaß" },
          ],
          status: "Entwurf angelegt · Bereit zur Prüfung",
        },
      ],
    },
    engine: {
      eyebrow: "Integration Engine",
      titleLead: "Ein gemeinsamer Kern,",
      titleMuted: "drei Schritte bis zum Entwurf.",
      steps: [
        {
          num: "01",
          title: "Lesen & Normalisieren",
          description:
            "Dokumente aus autorisierten E-Mails oder Ordnern werden typisiert ausgelesen und in ein einheitliches Auftragsmodell überführt.",
          cardTitle: "Canonical Data Model",
          cardSub: "Unabhängig von LLM und Zielsoftware",
          rows: [
            { label: "Quelle", value: "Autorisierter Posteingang / PDF" },
            { label: "Aktion", value: "CreateDraftOrder", active: true },
            { label: "Prüfung", value: "Pflichtfelder & Stammdaten" },
          ],
          footer: "Unsicherheiten werden eskaliert statt geraten.",
        },
        {
          num: "02",
          title: "UIA-first, nicht UIA-only",
          description:
            "Je Software wählt der Adapter den stabilsten zulässigen Weg – von API oder XML-Import bis zu Microsoft UI Automation.",
          cardTitle: "Adapter-Priorität",
          cardSub: "Wechsel auf stabilere Schnittstelle ohne Neubau",
          rows: [
            { label: "01", value: "API / Herstellerinterface · CSV / XML" },
            { label: "02", value: "Microsoft UI Automation (UIA)", active: true },
            { label: "03", value: "MSAA · Vision nur als letzte Option" },
          ],
          footer: "Adapter werden kundenübergreifend wiederverwendet.",
        },
        {
          num: "03",
          title: "Lokal ausführen & prüfen",
          description:
            "Der lokale Runner schreibt den Entwurf verifiziert ins Zielsystem; Mitarbeiter prüfen gegen die Quelle und geben frei.",
          cardTitle: "Local Runner & Audit",
          cardSub: "Kontrollierte Ausführung auf Test- oder Arbeitsplatz",
          rows: [
            { label: "Zustand", value: "Fenster- & Feldprüfung aktiv" },
            { label: "Ergebnis", value: "Entwurf verifiziert · Job-ID", active: true },
            { label: "Freigabe", value: "Menschliche Bestätigung im Betrieb" },
          ],
          footer: "Abbruch bei unklarem Zustand — keine Dubletten.",
        },
      ],
    },
    security: {
      eyebrow: "Sicherheit",
      titleLead: "Kontrollierte lokale Ausführung.",
      titleMuted: "Von Beginn an mitgedacht.",
      principles: [
        {
          title: "Minimalprinzip",
          detail: "Zugriff ausschließlich auf vereinbarte Quellen und Zielsysteme mit begrenzten Rollen.",
        },
        {
          title: "Entwürfe statt Buchungen",
          detail: "Prüfbare Vorschau und klare Freigaben — keine unbeaufsichtigten Blindbuchungen.",
        },
        {
          title: "Datensparsamkeit",
          detail: "Nur notwendige Felder werden verarbeitet; Screenshots und volle Logs bleiben lokal.",
        },
        {
          title: "Testdaten zuerst",
          detail: "Jeder Pilot startet ausschließlich mit synthetischen oder ausdrücklich freigegebenen Testdaten.",
        },
      ],
      deployments: [
        {
          label: "Windows-PC (Pilot)",
          detail: "Autorisierter Testarbeitsplatz mit lokalem Runner.",
        },
        {
          label: "Dedizierte VM",
          detail: "Eigene Benutzerumgebung für geregelten Betrieb.",
        },
        {
          label: "Optional: Somicus-Box",
          detail: "Dediziertes Gerät direkt im Kundennetz.",
        },
      ],
    },
    pilot: {
      eyebrow: "Pilot · Österreich & DACH",
      titleLead: "Starten Sie mit",
      titleMuted: "einem klaren Prozess.",
      intro:
        "Wir arbeiten direkt mit Geschäftsführung und Fachanwendern — kurz, konkret und risikofrei auf Testdaten.",
      steps: [
        { num: "01", label: "15–20 Min. Erstgespräch zu Software, Version & Ablauf" },
        { num: "02", label: "Techniktest für Import, API oder UIA am Testmandanten" },
        { num: "03", label: "Adapter v1, Review-Ansicht und beaufsichtigter Testlauf" },
      ],
      directLabel: "Direkt per E-Mail",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Ihr Name",
        companyLabel: "Unternehmen",
        companyPlaceholder: "Firmenname",
        softwareLabel: "Software (optional)",
        softwarePlaceholder: "z. B. Kplus, WinDispo, orgacalc",
        emailLabel: "E-Mail",
        emailPlaceholder: "name@unternehmen.at",
        messageLabel: "Ablauf",
        messagePlaceholder: "Welcher manuelle Ablauf kostet aktuell am meisten Zeit?",
        submit: "Pilot anfragen",
        submitting: "Wird gesendet …",
        successTitle: "Anfrage erhalten",
        successBody: "Vielen Dank. Wir melden uns kurzfristig für ein kurzes Erstgespräch.",
        resetButton: "Weitere Anfrage",
        errorGeneric: "Senden fehlgeschlagen. Bitte schreiben Sie an vitanbalint@gmail.com.",
        errorRateLimit: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.",
        errorValidation: "Bitte füllen Sie Name, Unternehmen, E-Mail und Nachricht aus.",
      },
    },
    legal: {
      imprint: {
        title: "Impressum",
        updated: "Stand: Dezember 2026",
        intro: "Angaben gemäß § 5 ECG und Offenlegung gemäß § 25 Mediengesetz.",
        sections: [
          {
            heading: "Medieninhaber & Kontakt",
            body: "Bálint Vitán · Sonnenallee 105/2/1/b, 1220 Wien, Österreich\nE-Mail: vitanbalint@gmail.com · Website: www.somicus.com",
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
            body: "Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Wien, Österreich · vitanbalint@gmail.com",
          },
          {
            heading: "Hosting & Analyse",
            body: "Bereitstellung über Vercel Inc. (EU / Frankfurt) mit technisch notwendigen Zugriffslogs (Art. 6 Abs. 1 lit. f DSGVO) und cookieloser Vercel Web Analytics.",
          },
          {
            heading: "Kontaktanfragen & Rechte",
            body: "Formulardaten verarbeiten wir ausschließlich zur Bearbeitung Ihrer Anfrage über Google (Gmail) (Art. 6 Abs. 1 lit. b/f DSGVO). Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch sowie Beschwerde bei der Österreichischen Datenschutzbehörde (www.dsb.gv.at).",
          },
        ],
      },
    },
  },
  en: {
    meta: {
      title: "Somicus · Automation infrastructure for existing enterprise software",
      description:
        "The reusable integration engine connecting established enterprise software with modern automation — without replacing your systems.",
    },
    nav: {
      homeAria: "Somicus Home",
      items: [
        { id: "mission", label: "Mission" },
        { id: "workflow", label: "Workflow" },
        { id: "engine", label: "Engine" },
        { id: "security", label: "Security" },
      ],
      cta: "Request Pilot",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langSwitchAria: "Select language",
    },
    hero: {
      headlineLine1: "Automation for",
      headlineLine2: "existing software.",
      subheadline:
        "The reusable integration engine that connects established enterprise software with modern automation — without replacing your systems.",
      primaryCta: "Request Pilot",
    },
    footer: {
      location: "Vienna · Austria",
      imprint: "Imprint",
      privacy: "Privacy",
    },
    mission: {
      eyebrow: "Mission",
      titleLead: "Automation for every business.",
      titleMuted: "Regardless of its software.",
      body: "We build the reusable execution layer for established industry software. Your core systems remain the system of record — manual handoffs from emails, PDFs, and portals disappear.",
      pillars: [
        {
          num: "01",
          title: "Legacy First",
          detail: "Purpose-built for established Windows industry software where open APIs are missing or incomplete.",
        },
        {
          num: "02",
          title: "Infrastructure, not an agency",
          detail: "One shared core and reusable software adapters instead of custom one-off consulting projects.",
        },
        {
          num: "03",
          title: "Controlled Execution",
          detail: "Runs locally with verifiable drafts rather than unsupervised autonomous commits.",
        },
      ],
      cta: "Request Pilot",
    },
    workflow: {
      eyebrow: "Workflow",
      titleLead: "One logical workflow,",
      titleMuted: "across existing industry systems.",
      cta: "Request Pilot",
      cases: [
        {
          id: "handwerk",
          label: "Trades",
          software: "Kplus · Building Services",
          flowLabel: "Email → Service Order Draft",
          statement:
            "Turn incoming maintenance emails directly into verified service order drafts inside your existing software.",
          guardrail: "Drafts for approval — scheduling and priorities stay with your team.",
          sourceFile: "Service_Request_1160.eml",
          fields: [
            { key: "Client", value: "Property Mgmt West" },
            { key: "Location", value: "1160 Vienna · Staircase 2" },
            { key: "Access", value: "Mon–Wed, 08:00–12:00" },
          ],
          status: "Draft created · Ready for approval",
        },
        {
          id: "transport",
          label: "Logistics",
          software: "WinDispo · Freight Dispatch",
          flowLabel: "Freight PDF → Transport Draft",
          statement:
            "Extract routes, pallet weights, and references from freight PDFs straight into your dispatch screen.",
          guardrail: "Ambiguous fields are flagged for review — never guessed.",
          sourceFile: "FreightOrder_4821.pdf",
          fields: [
            { key: "Route", value: "4050 Traun → 80939 Munich" },
            { key: "Cargo", value: "12 EPAL · 6,400 kg" },
            { key: "Slot", value: "Ref. SP-4821 · 07:30" },
          ],
          status: "Draft created · Dispatch review",
        },
        {
          id: "entsorgung",
          label: "Waste",
          software: "Waste Management ERP",
          flowLabel: "Container Order → Delivery Draft",
          statement:
            "Capture container size, waste fraction, and jobsite details automatically from incoming orders.",
          guardrail: "Final sign-off and routing remain fully in your operators' hands.",
          sourceFile: "Container_Order_North.eml",
          fields: [
            { key: "Container", value: "7 m³ Skip" },
            { key: "Material", value: "Clean rubble" },
            { key: "Site", value: "Industriestraße 18" },
          ],
          status: "Draft created · Awaiting check",
        },
        {
          id: "tischlerei",
          label: "Joinery",
          software: "orgacalc · Vertical ERP",
          flowLabel: "Quote Approval → Project Draft",
          statement:
            "Structure dimensions, finishes, and line items from client approvals directly into your ERP order draft.",
          guardrail: "Every draft stays linked side-by-side to its original source file.",
          sourceFile: "Order_A2041.pdf",
          fields: [
            { key: "Reference", value: "Quote A-2041" },
            { key: "Finish", value: "Oiled oak · 4 items" },
            { key: "Target", value: "CW 14 incl. measurement" },
          ],
          status: "Draft created · Ready to review",
        },
      ],
    },
    engine: {
      eyebrow: "Integration Engine",
      titleLead: "One shared core,",
      titleMuted: "three steps to a verified draft.",
      steps: [
        {
          num: "01",
          title: "Extract & Normalize",
          description:
            "Documents from authorized inboxes or folders are parsed into typed fields and mapped to one canonical order model.",
          cardTitle: "Canonical Data Model",
          cardSub: "Decoupled from any single LLM or ERP",
          rows: [
            { label: "Input", value: "Authorized inbox / PDF" },
            { label: "Action", value: "CreateDraftOrder", active: true },
            { label: "Checks", value: "Required fields & master data" },
          ],
          footer: "Uncertainties escalate explicitly — never hallucinated.",
        },
        {
          num: "02",
          title: "UIA-first, not UIA-only",
          description:
            "Each adapter selects the most robust authorized path — from vendor APIs or XML imports down to Microsoft UI Automation.",
          cardTitle: "Adapter Priority",
          cardSub: "Upgrade interfaces without rebuilding workflows",
          rows: [
            { label: "01", value: "Vendor API · CSV / XML Import" },
            { label: "02", value: "Microsoft UI Automation (UIA)", active: true },
            { label: "03", value: "MSAA · Vision only as last resort" },
          ],
          footer: "Adapters compound across customers on the same software.",
        },
        {
          num: "03",
          title: "Execute Locally & Review",
          description:
            "A controlled local runner writes and verifies the draft inside the target system; your team reviews and approves.",
          cardTitle: "Local Runner & Audit",
          cardSub: "Controlled execution on test or dedicated machine",
          rows: [
            { label: "Guard", value: "Window & field state verification" },
            { label: "Output", value: "Verified draft · Job ID", active: true },
            { label: "Sign-off", value: "Human approval in your workflow" },
          ],
          footer: "Deterministic abort on unexpected UI state — zero duplicates.",
        },
      ],
    },
    security: {
      eyebrow: "Security",
      titleLead: "Controlled local execution.",
      titleMuted: "Built in from day one.",
      principles: [
        {
          title: "Least Privilege",
          detail: "Access scoped strictly to agreed sources and target systems under dedicated roles.",
        },
        {
          title: "Drafts Over Commits",
          detail: "Inspectable previews and explicit approvals — never unsupervised risky bookings.",
        },
        {
          title: "Data Minimization",
          detail: "Process only required fields; screenshots and raw logs stay local by default.",
        },
        {
          title: "Test Data First",
          detail: "Every pilot starts exclusively with synthetic or explicitly approved test data.",
        },
      ],
      deployments: [
        {
          label: "Windows PC (Pilot)",
          detail: "Authorized test workstation with a supervised local runner.",
        },
        {
          label: "Dedicated VM",
          detail: "Isolated user session for scheduled or parallel operations.",
        },
        {
          label: "Optional: Somicus-Box",
          detail: "Dedicated appliance directly inside your company network.",
        },
      ],
    },
    pilot: {
      eyebrow: "Pilot · Austria & DACH",
      titleLead: "Start with",
      titleMuted: "one clear workflow.",
      intro:
        "We work directly with leadership and operators — concise, structured, and tested on safe data first.",
      steps: [
        { num: "01", label: "15–20 min intro call on software, version & volume" },
        { num: "02", label: "Technical check for import, API, or UIA on a test tenant" },
        { num: "03", label: "Adapter v1, review view, and supervised test run" },
      ],
      directLabel: "Direct email",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        companyLabel: "Company",
        companyPlaceholder: "Company name",
        softwareLabel: "Software (optional)",
        softwarePlaceholder: "e.g. Kplus, WinDispo, orgacalc",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        messageLabel: "Workflow",
        messagePlaceholder: "Which recurring manual workflow takes the most time today?",
        submit: "Request Pilot",
        submitting: "Sending …",
        successTitle: "Request received",
        successBody: "Thank you. We will follow up shortly to schedule a brief intro call.",
        resetButton: "Send another",
        errorGeneric: "Could not send right now. Please write to vitanbalint@gmail.com.",
        errorRateLimit: "Too many requests. Please try again later.",
        errorValidation: "Please complete name, company, valid email, and message.",
      },
    },
    legal: {
      imprint: {
        title: "Imprint",
        updated: "As of: December 2026",
        intro: "Information pursuant to § 5 Austrian ECG and § 25 Austrian Media Act.",
        sections: [
          {
            heading: "Media Owner & Contact",
            body: "Bálint Vitán · Sonnenallee 105/2/1/b, 1220 Vienna, Austria\nEmail: vitanbalint@gmail.com · Website: www.somicus.com",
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
            body: "Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Vienna, Austria · vitanbalint@gmail.com",
          },
          {
            heading: "Hosting & Analytics",
            body: "Hosted via Vercel Inc. (EU Frankfurt) with technically necessary access logs (Art. 6(1)(f) GDPR) and cookieless Vercel Web Analytics.",
          },
          {
            heading: "Inquiries & Rights",
            body: "Form submissions are processed solely to handle your inquiry via Google (Gmail) (Art. 6(1)(b)/(f) GDPR). You have rights of access, rectification, erasure, restriction, objection, and complaint with the Austrian Data Protection Authority (www.dsb.gv.at).",
          },
        ],
      },
    },
  },
};
