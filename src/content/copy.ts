export type Locale = "de" | "en";

export type PanelId = "mission" | "workflow" | "engine" | "security" | "pilot";
export type LegalId = "imprint" | "privacy";

export interface WorkflowCase {
  id: string;
  label: string;
  softwareHint: string;
  inputType: string;
  action: string;
  summary: string;
  sourceLabel: string;
  sourcePreview: string;
  extractedFields: { label: string; value: string }[];
  draftStatus: string;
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
    closePanel: string;
    langSwitchAria: string;
  };
  hero: {
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryHint: string;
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
    quote: string;
    subnote: string;
    principles: { code: string; title: string; body: string }[];
  };
  workflow: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    steps: string[];
    cases: WorkflowCase[];
    sourceHeader: string;
    draftHeader: string;
    guardrailTitle: string;
    guardrailBody: string;
    cta: string;
  };
  engine: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    coreHeading: string;
    coreSub: string;
    layers: { name: string; detail: string; tag: string }[];
    uiaHeading: string;
    uiaSub: string;
    paths: {
      rank: string;
      method: string;
      role: string;
      description: string;
      highlight?: boolean;
    }[];
  };
  security: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    pillars: { title: string; body: string }[];
    deploymentsTitle: string;
    deployments: { name: string; badge: string; body: string }[];
    testDataNote: string;
  };
  pilot: {
    eyebrow: string;
    titleLead: string;
    titleMuted: string;
    phases: { step: string; title: string; detail: string }[];
    directContactLabel: string;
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
      sections: { heading: string; paragraphs: string[] }[];
    }
  >;
}

export const COPY: Record<Locale, SiteCopy> = {
  de: {
    meta: {
      title: "Somicus · Automatisierungsinfrastruktur für bestehende Unternehmenssoftware",
      description:
        "Eine wiederverwendbare Integration Engine, die bestehende Branchensoftware mit moderner Automatisierung verbindet – ohne Systemwechsel.",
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
      closePanel: "Zurück zur Startseite",
      langSwitchAria: "Sprache wechseln",
    },
    hero: {
      headlineLine1: "Automatisierung für",
      headlineLine2: "bestehende Software.",
      subheadline:
        "Die wiederverwendbare Integration Engine, die etablierte Branchensoftware mit moderner Automatisierung verbindet – ohne Systemwechsel.",
      primaryCta: "Pilot anfragen",
      secondaryHint: "Österreich & DACH · Legacy First · Kontrollierte lokale Ausführung",
    },
    footer: {
      location: "Wien · Österreich",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    mission: {
      eyebrow: "Mission & Leitsätze",
      titleLead: "Bestehende Software bleibt.",
      titleMuted: "Die manuellen Lücken verschwinden.",
      quote:
        "Unsere Mission ist es, Automatisierung für jedes Unternehmen zugänglich zu machen – unabhängig von der Software, die es verwendet.",
      subnote:
        "Somicus ist keine Automatisierungsagentur, sondern die wiederverwendbare Ausführungsschicht für etablierte Unternehmenssoftware.",
      principles: [
        {
          code: "01",
          title: "Automatisierungsinfrastruktur",
          body: "Bestehende Software bleibt das führende System. Somicus ergänzt diese statt sie zu ersetzen.",
        },
        {
          code: "02",
          title: "Integration Engine",
          body: "Ein gemeinsamer Kern ermöglicht neue Connectoren, Workflows und Kunden – ohne bei null anzufangen.",
        },
        {
          code: "03",
          title: "Legacy First",
          body: "Bewusster Fokus auf etablierte Windows-Branchensoftware mit schwer zugänglichen oder unvollständigen Schnittstellen.",
        },
        {
          code: "04",
          title: "Bottom-up",
          body: "Direkte Zusammenarbeit mit KMU und den Fachanwendern, die den Prozess täglich ausführen.",
        },
        {
          code: "05",
          title: "Security by Design",
          body: "Datenschutz, Minimalprinzip und kontrollierte lokale Ausführung sind von Beginn an Teil der Architektur.",
        },
        {
          code: "06",
          title: "Infrastructure, not an agency",
          body: "Produktisiertes Onboarding und wiederverwendbare Adapter statt dauerhafter Einzelprojektarbeit.",
        },
      ],
    },
    workflow: {
      eyebrow: "Der erste universelle Workflow",
      titleLead: "Ein logischer Ablauf,",
      titleMuted: "über unterschiedliche Branchensysteme.",
      steps: [
        "E-Mail / PDF",
        "Daten lesen",
        "Validieren & zuordnen",
        "Entwurf anlegen",
        "Prüfen & freigeben",
      ],
      sourceHeader: "Eingehende Quelle",
      draftHeader: "Entwurf im Zielsystem",
      guardrailTitle: "Entwürfe statt blinder Buchungen",
      guardrailBody:
        "Bei unklaren Angaben fordert Somicus eine Ergänzung an, statt Werte zu erfinden. Terminwahl, Priorisierung und Freigabe bleiben beim Betrieb.",
      cta: "Pilot für Ihren Prozess anfragen",
      cases: [
        {
          id: "handwerk",
          label: "Handwerk",
          softwareHint: "z. B. Kplus · HAPAK",
          inputType: "E-Mail einer Hausverwaltung",
          action: "Serviceauftrag vorbereiten",
          summary:
            "Extrahiert Objektadresse, Auftraggeber, Störungsbeschreibung und Zeitfenster – und legt einen überprüfbaren Serviceauftragsentwurf an.",
          sourceLabel: "Wartungsanfrage_Objekt_1160.eml",
          sourcePreview:
            "Bitte um zeitnahe Überprüfung der Heizungspumpe im Objekt Wattgasse, Stiege 2. Zugang über Hausbesorger Mo–Mi 08:00–12:00.",
          extractedFields: [
            { label: "Auftraggeber", value: "Hausverwaltung West" },
            { label: "Einsatzort", value: "1160 Wien · Stiege 2" },
            { label: "Zeitfenster", value: "Mo–Mi, 08:00–12:00" },
            { label: "Aktion", value: "CreateDraftOrder → Serviceauftrag" },
          ],
          draftStatus: "Entwurf angelegt · Wartet auf Freigabe",
        },
        {
          id: "transport",
          label: "Transport",
          softwareHint: "z. B. WinDispo · Speditions-ERP",
          inputType: "PDF-Frachtauftrag",
          action: "Transportauftrag vorbereiten",
          summary:
            "Liest Lade- und Entladestellen, Gewichte, Referenznummern und Zeitfenster aus Fracht-PDFs und füllt die Dispo-Maske als Entwurf vor.",
          sourceLabel: "Frachtauftrag_AT-DE_4821.pdf",
          sourcePreview:
            "Abholung 4050 Traun (Rampe 4) → Zustellung 80939 München. 12 Europaletten, 6.400 kg, Ref. SP-4821, Fixtermin 07:30.",
          extractedFields: [
            { label: "Relation", value: "4050 Traun → 80939 München" },
            { label: "Ladung", value: "12 EPAL · 6.400 kg" },
            { label: "Referenz", value: "SP-4821 · Fix 07:30" },
            { label: "Aktion", value: "CreateDraftOrder → Transportauftrag" },
          ],
          draftStatus: "Entwurf angelegt · Disposition prüft",
        },
        {
          id: "entsorgung",
          label: "Entsorgung",
          softwareHint: "z. B. rona:office · ReCoLog",
          inputType: "Containerbestellung",
          action: "Liefer- / Abholauftrag vorbereiten",
          summary:
            "Erkennt Behältertyp, Abfallart, Baustellenadresse und Wunschtermin aus E-Mails oder Formularen für die schnelle Erfassung.",
          sourceLabel: "Muldenbestellung_Baustelle_Nord.eml",
          sourcePreview:
            "Benötigen am Donnerstag eine 7 m³ Absetzmulde für Bauschutt (ohne Gips) auf Baustelle Industriestraße 18, Ansprechpartner Hr. Gruber.",
          extractedFields: [
            { label: "Behälter", value: "7 m³ Absetzmulde" },
            { label: "Fraktion", value: "Bauschutt (sortenrein)" },
            { label: "Lieferort", value: "Industriestraße 18" },
            { label: "Aktion", value: "CreateDraftOrder → Lieferauftrag" },
          ],
          draftStatus: "Entwurf angelegt · Bereit zur Prüfung",
        },
        {
          id: "tischlerei",
          label: "Tischlerei",
          softwareHint: "z. B. orgacalc · EDV-Hausleitner",
          inputType: "Kundenanfrage / Angebotsdaten",
          action: "Auftragsentwurf vorbereiten",
          summary:
            "Strukturiert Maße, Dekore, Positionen und Liefertermine aus Anfragen und erstellt einen sauberen Auftragsentwurf im Branchen-ERP.",
          sourceLabel: "Anfrage_Einbauschrank_Leogang.pdf",
          sourcePreview:
            "Freigabe gemäß Angebot A-2041: Garderobe Eiche natur geölt, 4 Positionen, Montagewunsch KW 14 inkl. Aufmaßtermin.",
          extractedFields: [
            { label: "Referenz", value: "Angebot A-2041" },
            { label: "Material", value: "Eiche natur geölt · 4 Pos." },
            { label: "Zieltermin", value: "KW 14 inkl. Aufmaß" },
            { label: "Aktion", value: "CreateDraftOrder → Projektauftrag" },
          ],
          draftStatus: "Entwurf angelegt · Freigabe offen",
        },
        {
          id: "hausverwaltung",
          label: "Hausverwaltung",
          softwareHint: "z. B. IGEL Real · Fachsoftware",
          inputType: "Schadensmeldung / Mietvertrag",
          action: "Vorgang oder Vertragsdaten vorbereiten",
          summary:
            "Ordnet eingehende Schadensmeldungen oder Vertragsdokumente direkt dem richtigen Objekt und Bestand zu – vollständig nachvollziehbar.",
          sourceLabel: "Schadensmeldung_Top14.eml",
          sourcePreview:
            "Wasseraustritt unter Küchenspüle in Top 14, Liegenschaft Hauptstraße 22. Fotos im Anhang, Mieter erreichbar ab 14:00 Uhr.",
          extractedFields: [
            { label: "Objekt / Top", value: "Hauptstraße 22 · Top 14" },
            { label: "Kategorie", value: "Sanitär / Schadensfall" },
            { label: "Erreichbarkeit", value: "Ab 14:00 Uhr" },
            { label: "Aktion", value: "CreateDraftTicket → Vorgang" },
          ],
          draftStatus: "Vorgang vorbereitet · Sachbearbeitung prüft",
        },
      ],
    },
    engine: {
      eyebrow: "Architektur · UIA-First, nicht UIA-Only",
      titleLead: "Ein gemeinsamer Kern,",
      titleMuted: "der robusteste Weg je Zielsystem.",
      coreHeading: "Die Integration Engine",
      coreSub:
        "Die Engine kennt generische Aktionen wie CreateDraftOrder. Nur der schlanke Adapter kennt Masken, Felder und Version der Zielsoftware.",
      layers: [
        {
          name: "Input Layer & Extraktion",
          tag: "01",
          detail:
            "Autorisierte E-Mail- oder Ordnerquellen entgegennehmen, Felder typisiert auslesen, Stammdaten zuordnen und Unsicherheiten eskalieren.",
        },
        {
          name: "Canonical Data Model",
          tag: "02",
          detail:
            "Einheitliches Datenmodell für Aufträge, Kunden, Positionen, Termine und Referenzen – unabhängig vom LLM und der Branchensoftware.",
        },
        {
          name: "Workflow Engine & Adapter Registry",
          tag: "03",
          detail:
            "Versionierte Abläufe, Zustandsprüfung, Dubletten-Erkennung und wiederverwendbare Adapter-Definitionen pro Softwareversion.",
        },
        {
          name: "Local Runner & Review UI",
          tag: "04",
          detail:
            "Autorisierte lokale Ausführung mit Ergebnisverifizierung, sichtbarem Vergleich zur Originalquelle, menschlicher Freigabe und Audit-Trail.",
        },
      ],
      uiaHeading: "Technische Priorität je Software",
      uiaSub:
        "Adapter können nahtlos auf stabilere Schnittstellen wechseln, ohne den Workflow neu zu bauen.",
      paths: [
        {
          rank: "01",
          method: "API / Herstellerinterface",
          role: "Bevorzugt",
          description: "Vorgesehene Schnittstelle nutzen, sobald verfügbar und prozesstauglich.",
        },
        {
          rank: "02",
          method: "CSV / XML / Import",
          role: "Batch-Weg",
          description: "Stabiler strukturierter Datei-Import bei passendem Zielstatus.",
        },
        {
          rank: "03",
          method: "Microsoft UI Automation (UIA)",
          role: "Legacy-Fokus",
          description:
            "Erkennt Win32-, WinForms- und WPF-Elemente über Eigenschaften statt fragiler Bildschirmkoordinaten.",
          highlight: true,
        },
        {
          rank: "04",
          method: "MSAA / Active Accessibility",
          role: "Fallback",
          description: "Alternativer Zugriff für ältere zugängliche Desktop-Steuerelemente.",
        },
        {
          rank: "05",
          method: "Vision / Maus & Tastatur",
          role: "Letzte Option",
          description: "Nur mit strikter Fensterzustandsprüfung und definierter Abbruchlogik.",
        },
      ],
    },
    security: {
      eyebrow: "Kontrollierte, lokale Ausführung",
      titleLead: "Sicherheit als Architektur,",
      titleMuted: "nicht als nachträgliches Extra.",
      pillars: [
        {
          title: "Minimalprinzip",
          body: "Zugriff ausschließlich auf vereinbarte Quellen und Zielsysteme mit begrenzten Rollen – kein Umgehen bestehender Zugangskontrollen.",
        },
        {
          title: "Entwürfe statt Buchungen",
          body: "Prüfbare Vorschau und klare Zustandsübergänge. Kein unbeaufsichtigtes Ausführen rechtsverbindlicher oder risikoreicher Aktionen.",
        },
        {
          title: "Datensparsamkeit",
          body: "Nur notwendige Felder werden verarbeitet. Bildschirmbilder, sensible Inhalte und volle Logs verlassen das System nicht standardmäßig.",
        },
        {
          title: "Audit & Isolation",
          body: "Kundenbezogene Job-IDs, Rollentrennung, verschlüsselte Übertragung und nachvollziehbare Protokolle ohne unnötige personenbezogene Daten.",
        },
      ],
      deploymentsTitle: "Deployment-Optionen",
      deployments: [
        {
          name: "Windows-PC (Pilot)",
          badge: "Schnellster Start",
          body: "Autorisierter Testarbeitsplatz mit lokalem Runner und Testmandant – zunächst beaufsichtigt.",
        },
        {
          name: "Dedizierter Rechner / VM",
          badge: "Regelbetrieb",
          body: "Eigene Benutzerumgebung im Betrieb für parallele oder zeitgesteuerte Ausführung.",
        },
        {
          name: "Somicus-Box",
          badge: "Optional",
          body: "Dediziertes Gerät direkt im Kundennetz für maximale Kontrolle über lokale Verarbeitung.",
        },
      ],
      testDataNote:
        "Jeder Pilot startet ausschließlich mit synthetischen oder ausdrücklich freigegebenen Testdaten. Produktivdaten folgen erst nach separater Freigabe.",
    },
    pilot: {
      eyebrow: "Pilotprogramm · Österreich & DACH",
      titleLead: "Vom Erstgespräch",
      titleMuted: "zum ersten wiederverwendbaren Adapter.",
      phases: [
        {
          step: "01",
          title: "Qualifizierung (15–20 Min.)",
          detail: "Software, Version, Dateneingang, Volumen und Testumgebung gemeinsam klären.",
        },
        {
          step: "02",
          title: "Prozess & Techniktest",
          detail: "Typische Testfälle beobachten; Import, API oder UIA-Baum direkt am Testsystem prüfen.",
        },
        {
          step: "03",
          title: "Adapter v1 & Review-UI",
          detail: "Ein sauberer Workflow über das kanonische Datenmodell inkl. lokaler Ausführung und Audit.",
        },
        {
          step: "04",
          title: "Beaufsichtigter Testlauf",
          detail: "Feldqualität, Zeitersparnis und Stabilität gemeinsam auf realitätsnahen Testdaten messen.",
        },
      ],
      directContactLabel: "Direkter Kontakt",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Ihr Name",
        companyLabel: "Unternehmen",
        companyPlaceholder: "Firmenname",
        softwareLabel: "Branchensoftware (optional)",
        softwarePlaceholder: "z. B. Kplus, WinDispo, orgacalc …",
        emailLabel: "E-Mail",
        emailPlaceholder: "name@unternehmen.at",
        messageLabel: "Welchen Ablauf möchten Sie entlasten?",
        messagePlaceholder: "z. B. Auftragsanlage aus E-Mails/PDFs in unserer Windows-Software …",
        submit: "Pilot anfragen",
        submitting: "Wird gesendet …",
        successTitle: "Anfrage erhalten",
        successBody: "Vielen Dank. Wir melden uns kurzfristig für ein kurzes Erstgespräch.",
        resetButton: "Weitere Anfrage senden",
        errorGeneric: "Senden fehlgeschlagen. Bitte schreiben Sie direkt an vitanbalint@gmail.com.",
        errorRateLimit: "Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es später erneut.",
        errorValidation: "Bitte füllen Sie Name, Unternehmen, gültige E-Mail und Nachricht aus.",
      },
    },
    legal: {
      imprint: {
        title: "Impressum",
        updated: "Stand: Dezember 2026",
        intro:
          "Informationen gemäß § 5 E-Commerce-Gesetz (ECG) und Offenlegung gemäß § 25 Mediengesetz.",
        sections: [
          {
            heading: "Medieninhaber & Diensteanbieter",
            paragraphs: [
              "Bálint Vitán\nSonnenallee 105/2/1/b\n1220 Wien, Österreich",
              "E-Mail: vitanbalint@gmail.com\nWebsite: www.somicus.com",
            ],
          },
          {
            heading: "Grundlegende Richtung",
            paragraphs: [
              "Diese Website informiert über Somicus, ein Softwareprojekt für Automatisierungs- und Integrationsinfrastruktur für bestehende Unternehmenssoftware.",
            ],
          },
          {
            heading: "Haftung & Markenrechte",
            paragraphs: [
              "Inhalte werden mit Sorgfalt erstellt; für Vollständigkeit und Aktualität wird keine Gewähr übernommen. Genannte Software- und Produktnamen sind Marken der jeweiligen Rechteinhaber und dienen ausschließlich der fachlichen Einordnung; es besteht keine Partnerschaft oder Zugehörigkeit.",
            ],
          },
        ],
      },
      privacy: {
        title: "Datenschutz",
        updated: "Stand: Dezember 2026",
        intro:
          "Der Schutz Ihrer Daten ist uns wichtig. Diese Website verwendet keine Werbe-Tracker und keine Cookies von Drittanbietern.",
        sections: [
          {
            heading: "1. Verantwortlicher",
            paragraphs: [
              "Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Wien, Österreich · E-Mail: vitanbalint@gmail.com",
            ],
          },
          {
            heading: "2. Hosting & Webanalyse",
            paragraphs: [
              "Diese Website wird über Vercel Inc. (Region EU / Frankfurt) bereitgestellt. Dabei verarbeitet der Server technisch notwendige Zugriffsdaten (z. B. IP-Adresse, Zeitpunkt, Browsertyp) zur sicheren Auslieferung (Art. 6 Abs. 1 lit. f DSGVO). Zudem nutzen wir cookielose Vercel Web Analytics ohne personenbezogene Profile.",
            ],
          },
          {
            heading: "3. Pilot- & Kontaktanfragen",
            paragraphs: [
              "Wenn Sie das Kontaktformular nutzen oder uns per E-Mail schreiben, verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Der E-Mail-Empfang erfolgt über Google (Gmail).",
            ],
          },
          {
            heading: "4. Ihre Rechte",
            paragraphs: [
              "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie das Beschwerderecht bei der Österreichischen Datenschutzbehörde (www.dsb.gv.at).",
            ],
          },
        ],
      },
    },
  },
  en: {
    meta: {
      title: "Somicus · Automation infrastructure for existing enterprise software",
      description:
        "A reusable integration engine connecting established enterprise software with modern automation — without replacing your systems.",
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
      closePanel: "Back to start",
      langSwitchAria: "Switch language",
    },
    hero: {
      headlineLine1: "Automation for",
      headlineLine2: "existing software.",
      subheadline:
        "The reusable integration engine that connects established enterprise software with modern automation — without replacing your systems.",
      primaryCta: "Request Pilot",
      secondaryHint: "Austria & DACH · Legacy First · Controlled Local Execution",
    },
    footer: {
      location: "Vienna · Austria",
      imprint: "Imprint",
      privacy: "Privacy",
    },
    mission: {
      eyebrow: "Mission & Principles",
      titleLead: "Existing software stays.",
      titleMuted: "The manual gaps disappear.",
      quote:
        "Our mission is to make automation accessible to every business, regardless of the software it relies on.",
      subnote:
        "Somicus is not another automation agency — it is the reusable execution layer built for established enterprise software.",
      principles: [
        {
          code: "01",
          title: "Automation Infrastructure",
          body: "Your existing software remains the system of record. Somicus extends it instead of forcing a migration.",
        },
        {
          code: "02",
          title: "Integration Engine",
          body: "One reusable core powers new connectors, workflows, and deployments without rebuilding from scratch.",
        },
        {
          code: "03",
          title: "Legacy First",
          body: "Purpose-built for established Windows industry software where public APIs are missing, costly, or incomplete.",
        },
        {
          code: "04",
          title: "Bottom-up",
          body: "Direct collaboration with SMEs and the operators who execute the workflow every single day.",
        },
        {
          code: "05",
          title: "Security by Design",
          body: "Privacy, least privilege, and controlled local execution are architected in from day one.",
        },
        {
          code: "06",
          title: "Infrastructure, not an agency",
          body: "Productized onboarding and reusable software adapters instead of bespoke one-off consulting projects.",
        },
      ],
    },
    workflow: {
      eyebrow: "First Universal Workflow",
      titleLead: "One logical workflow,",
      titleMuted: "across different industry systems.",
      steps: [
        "Email / PDF",
        "Extract data",
        "Validate & map",
        "Create draft",
        "Review & approve",
      ],
      sourceHeader: "Incoming Source",
      draftHeader: "Draft in Target Software",
      guardrailTitle: "Drafts instead of blind commits",
      guardrailBody:
        "Whenever details are ambiguous, Somicus flags missing fields instead of inventing them. Scheduling, priority, and final approval always stay with your team.",
      cta: "Request a pilot for your workflow",
      cases: [
        {
          id: "handwerk",
          label: "Trades",
          softwareHint: "e.g. Kplus · HAPAK",
          inputType: "Property manager email",
          action: "Prepare service order",
          summary:
            "Extracts site address, client reference, fault description, and access window — preparing a reviewable service order draft.",
          sourceLabel: "Service_Request_1160.eml",
          sourcePreview:
            "Please inspect the heating circulation pump at Wattgasse, Staircase 2. Caretaker access Mon–Wed 08:00–12:00.",
          extractedFields: [
            { label: "Client", value: "Property Mgmt West" },
            { label: "Location", value: "1160 Vienna · Staircase 2" },
            { label: "Window", value: "Mon–Wed, 08:00–12:00" },
            { label: "Action", value: "CreateDraftOrder → Service Order" },
          ],
          draftStatus: "Draft created · Ready for approval",
        },
        {
          id: "transport",
          label: "Logistics",
          softwareHint: "e.g. WinDispo · Dispatch ERP",
          inputType: "PDF freight order",
          action: "Prepare transport order",
          summary:
            "Reads pickup and delivery stops, pallet weights, references, and fixed slots from freight PDFs to pre-fill dispatch drafts.",
          sourceLabel: "FreightOrder_AT-DE_4821.pdf",
          sourcePreview:
            "Pickup 4050 Traun (Dock 4) → Delivery 80939 Munich. 12 Euro pallets, 6,400 kg, Ref. SP-4821, fixed slot 07:30.",
          extractedFields: [
            { label: "Route", value: "4050 Traun → 80939 Munich" },
            { label: "Cargo", value: "12 EPAL · 6,400 kg" },
            { label: "Reference", value: "SP-4821 · Fixed 07:30" },
            { label: "Action", value: "CreateDraftOrder → Transport Order" },
          ],
          draftStatus: "Draft created · Dispatch review",
        },
        {
          id: "entsorgung",
          label: "Waste Mgmt",
          softwareHint: "e.g. rona:office · ReCoLog",
          inputType: "Container order",
          action: "Prepare delivery or pickup",
          summary:
            "Identifies container size, waste fraction, jobsite address, and requested date from emails or portal requests.",
          sourceLabel: "Container_Order_Site_North.eml",
          sourcePreview:
            "Need a 7 m³ skip for clean construction rubble (no gypsum) on Thursday at Industriestraße 18, contact Mr. Gruber.",
          extractedFields: [
            { label: "Container", value: "7 m³ Skip" },
            { label: "Material", value: "Clean rubble (no gypsum)" },
            { label: "Site", value: "Industriestraße 18" },
            { label: "Action", value: "CreateDraftOrder → Delivery Draft" },
          ],
          draftStatus: "Draft created · Ready for check",
        },
        {
          id: "tischlerei",
          label: "Joinery",
          softwareHint: "e.g. orgacalc · EDV-Hausleitner",
          inputType: "Client inquiry / quote specs",
          action: "Prepare order draft",
          summary:
            "Structures dimensions, finishes, line items, and target installation weeks directly into an ERP order draft.",
          sourceLabel: "Order_Wardrobe_Leogang.pdf",
          sourcePreview:
            "Approval per Quote A-2041: Natural oiled oak wardrobe, 4 line items, requested installation CW 14 incl. site measurement.",
          extractedFields: [
            { label: "Reference", value: "Quote A-2041" },
            { label: "Specification", value: "Oiled oak · 4 items" },
            { label: "Target Week", value: "CW 14 incl. measurement" },
            { label: "Action", value: "CreateDraftOrder → Project Draft" },
          ],
          draftStatus: "Draft created · Awaiting sign-off",
        },
        {
          id: "hausverwaltung",
          label: "Property Mgmt",
          softwareHint: "e.g. IGEL Real · Property ERP",
          inputType: "Damage report / lease",
          action: "Prepare ticket or contract data",
          summary:
            "Maps incoming damage reports or tenant documents to the right building and unit with a complete traceable audit trail.",
          sourceLabel: "Incident_Unit14.eml",
          sourcePreview:
            "Water leak beneath kitchen sink in Unit 14, Hauptstraße 22. Photos attached; tenant reachable after 14:00.",
          extractedFields: [
            { label: "Building / Unit", value: "Hauptstraße 22 · Unit 14" },
            { label: "Category", value: "Plumbing / Incident" },
            { label: "Availability", value: "After 14:00" },
            { label: "Action", value: "CreateDraftTicket → Case Draft" },
          ],
          draftStatus: "Case prepared · Manager reviews",
        },
      ],
    },
    engine: {
      eyebrow: "Architecture · UIA-First, Not UIA-Only",
      titleLead: "One shared core,",
      titleMuted: "the most reliable path per target system.",
      coreHeading: "The Integration Engine",
      coreSub:
        "The engine operates on generic actions like CreateDraftOrder. Only the lightweight adapter knows a specific software's fields and screens.",
      layers: [
        {
          name: "Input Layer & Extraction",
          tag: "01",
          detail:
            "Ingest authorized email or folder sources, extract typed fields, match master data, and escalate ambiguity explicitly.",
        },
        {
          name: "Canonical Data Model",
          tag: "02",
          detail:
            "Unified representation for orders, customers, line items, schedules, and references — decoupled from any LLM or ERP.",
        },
        {
          name: "Workflow Engine & Adapter Registry",
          tag: "03",
          detail:
            "Versioned flows, state verification, duplicate detection, and reusable adapter definitions per target software version.",
        },
        {
          name: "Local Runner & Review UI",
          tag: "04",
          detail:
            "Authorized local execution with post-write verification, side-by-side source review, human approval, and audit logging.",
        },
      ],
      uiaHeading: "Execution Priority per System",
      uiaSub:
        "Adapters can graduate from UIA to native imports or APIs without rebuilding the workflow.",
      paths: [
        {
          rank: "01",
          method: "API / Native Vendor Interface",
          role: "Preferred",
          description: "Used first whenever an official interface exists and covers the workflow.",
        },
        {
          rank: "02",
          method: "CSV / XML / Structured Import",
          role: "Batch Path",
          description: "Stable file-based import whenever format, permissions, and draft state match.",
        },
        {
          rank: "03",
          method: "Microsoft UI Automation (UIA)",
          role: "Legacy Focus",
          description:
            "Identifies Win32, WinForms, and WPF controls by semantic properties rather than brittle screen coordinates.",
          highlight: true,
        },
        {
          rank: "04",
          method: "MSAA / Active Accessibility",
          role: "Fallback",
          description: "Secondary accessibility tree access for older desktop controls.",
        },
        {
          rank: "05",
          method: "Vision / Mouse & Keyboard",
          role: "Last Resort",
          description: "Used only with strict window-state verification and deterministic abort rules.",
        },
      ],
    },
    security: {
      eyebrow: "Controlled Local Execution",
      titleLead: "Security by architecture,",
      titleMuted: "not an afterthought.",
      pillars: [
        {
          title: "Least Privilege",
          body: "Scoped strictly to agreed data sources and target systems under dedicated roles — never bypassing access controls.",
        },
        {
          title: "Drafts Over Commits",
          body: "Inspectable previews and explicit state transitions. No unsupervised execution of legally binding or risky bookings.",
        },
        {
          title: "Data Minimization",
          body: "Process only required fields. Screenshots, sensitive documents, and raw logs do not leave your environment by default.",
        },
        {
          title: "Audit & Isolation",
          body: "Customer-scoped job IDs, role separation, encrypted transport, and concise audit trails avoiding unnecessary personal data.",
        },
      ],
      deploymentsTitle: "Deployment Options",
      deployments: [
        {
          name: "Windows PC (Pilot)",
          badge: "Fastest Start",
          body: "Authorized test workstation with a local runner and test tenant — executed under supervision.",
        },
        {
          name: "Dedicated Machine / VM",
          badge: "Operations",
          body: "Isolated user session inside your infrastructure for parallel or scheduled draft creation.",
        },
        {
          name: "Somicus-Box",
          badge: "Optional",
          body: "Dedicated appliance inside your company network for maximum local processing control.",
        },
      ],
      testDataNote:
        "Every pilot starts exclusively with synthetic or explicitly approved test data. Live production data requires a separate sign-off step.",
    },
    pilot: {
      eyebrow: "Pilot Program · Austria & DACH",
      titleLead: "From first call",
      titleMuted: "to your first reusable adapter.",
      phases: [
        {
          step: "01",
          title: "Qualification (15–20 min)",
          detail: "Align on software, version, input channels, weekly volume, and test environment.",
        },
        {
          step: "02",
          title: "Process & Technical Check",
          detail: "Walk through real test cases and validate API, import, or UIA access on a test system.",
        },
        {
          step: "03",
          title: "Adapter v1 & Review UI",
          detail: "Build one workflow over the canonical model with local execution, guards, and audit trail.",
        },
        {
          step: "04",
          title: "Supervised Test Run",
          detail: "Measure field accuracy, time saved, and reliability together on realistic test cases.",
        },
      ],
      directContactLabel: "Direct Contact",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your name",
        companyLabel: "Company",
        companyPlaceholder: "Company name",
        softwareLabel: "Industry software (optional)",
        softwarePlaceholder: "e.g. Kplus, WinDispo, orgacalc …",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        messageLabel: "Which recurring process do you want to automate?",
        messagePlaceholder: "e.g. Turning incoming PDFs/emails into order drafts in our Windows ERP …",
        submit: "Request Pilot",
        submitting: "Sending …",
        successTitle: "Request received",
        successBody: "Thank you. We will follow up shortly to schedule a brief intro call.",
        resetButton: "Send another inquiry",
        errorGeneric: "Could not send right now. Please write directly to vitanbalint@gmail.com.",
        errorRateLimit: "Too many requests in a short period. Please try again later.",
        errorValidation: "Please complete name, company, valid email, and a short message.",
      },
    },
    legal: {
      imprint: {
        title: "Imprint",
        updated: "As of: December 2026",
        intro:
          "Information pursuant to § 5 of the Austrian E-Commerce Act (ECG) and disclosure pursuant to § 25 of the Austrian Media Act.",
        sections: [
          {
            heading: "Media Owner & Service Provider",
            paragraphs: [
              "Bálint Vitán\nSonnenallee 105/2/1/b\n1220 Vienna, Austria",
              "Email: vitanbalint@gmail.com\nWebsite: www.somicus.com",
            ],
          },
          {
            heading: "Purpose of Website",
            paragraphs: [
              "This website provides information about Somicus, a software project building automation and integration infrastructure for existing enterprise software.",
            ],
          },
          {
            heading: "Liability & Trademarks",
            paragraphs: [
              "Content is prepared with care, without guarantee of completeness or currency. Mentioned software and product names are trademarks of their respective owners and are referenced solely for technical context without affiliation.",
            ],
          },
        ],
      },
      privacy: {
        title: "Privacy Policy",
        updated: "As of: December 2026",
        intro:
          "Protecting your data matters to us. This website uses no advertising trackers and sets no third-party cookies.",
        sections: [
          {
            heading: "1. Controller",
            paragraphs: [
              "Bálint Vitán, Sonnenallee 105/2/1/b, 1220 Vienna, Austria · Email: vitanbalint@gmail.com",
            ],
          },
          {
            heading: "2. Hosting & Analytics",
            paragraphs: [
              "This website is hosted via Vercel Inc. (EU Frankfurt region). Technically necessary access logs (such as IP address, timestamp, and browser type) are processed to ensure secure delivery (Art. 6(1)(f) GDPR). We use cookieless Vercel Web Analytics without personal profiles.",
            ],
          },
          {
            heading: "3. Pilot & Contact Inquiries",
            paragraphs: [
              "When you submit the pilot form or contact us by email, we process your details solely to respond to your inquiry (Art. 6(1)(b) or (f) GDPR). Email delivery is handled via Google (Gmail).",
            ],
          },
          {
            heading: "4. Your Rights",
            paragraphs: [
              "You have the right to access, rectification, erasure, restriction, data portability, and objection, as well as the right to lodge a complaint with the Austrian Data Protection Authority (www.dsb.gv.at).",
            ],
          },
        ],
      },
    },
  },
};
