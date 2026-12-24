import type { Locale } from "@/lib/site";

export interface DemoCopy {
  aria: string;
  steps: { label: string; caption: string }[];
  /** In order of arrival; `rank` is the place after sorting by urgency. */
  inbox: { title: string; items: { source: string; text: string; urgency: string; rank: number }[] };
  mail: { from: string; subject: string; body: { text: string; mark?: boolean }[] };
  match: { title: string; rows: { label: string; value: string; note: string; open?: boolean }[] };
  legacy: {
    title: string;
    menu: string[];
    buttons: { new: string; search: string; save: string };
    columns: string[];
    rows: string[][];
    dialog: string;
    fields: { label: string; value: string }[];
    newRow: string[];
    draft: string;
    approved: string;
  };
  review: {
    title: string;
    source: string;
    entry: string;
    rows: { source: string; entry: string; open?: boolean }[];
    approve: string;
    discard: string;
    approvedText: string;
    discardedText: string;
    replay: string;
  };
  note: string;
}

export interface RouteExample {
  route: string;
  title: string;
  lines: { label: string; value: string }[];
  /** How this adapter gets the order into the program. */
  steps: string[];
}

export interface EngineBlock {
  name: string;
  subtitle?: string;
  job: string;
}

export interface LandingCopy {
  meta: { title: string; description: string };
  hero: { h1: string; text: string; button: string; link: string; pilotLine: string };
  demo: DemoCopy;
  mission: { h2: string; text: string; points: { lead: string; body: string }[] };
  workflow: {
    h2: string;
    text: string;
    task: string;
    facts: string[];
    routes: RouteExample[];
  };
  engine: {
    h2: string;
    text: string;
    blocks: EngineBlock[];
    note: string;
    ui: {
      inbox: { from: string; text: string }[];
      facts: { label: string; value: string }[];
      missing: string;
      steps: string[];
      paths: string[];
      pathNote: string;
      confirmTitle: string;
      confirmText: string;
      confirmNo: string;
      confirmYes: string;
    };
  };
  security: { h2: string; text: string; points: { lead: string; body: string }[] };
  pilot: {
    h2: string;
    text: string;
    fitHeading: string;
    fitItems: string[];
    stepsHeading: string;
    steps: { lead: string; body: string }[];
    contact: { hint: string; button: string; mailSubject: string; mailBody: string };
  };
}

export const LANDING_COPY: Record<Locale, LandingCopy> = {
  de: {
    meta: {
      title: "Somicus | Automatisierungsinfrastruktur für bestehende Unternehmenssoftware",
      description:
        "Somicus entwickelt Automatisierung für bestehende Unternehmenssoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
    },
    hero: {
      h1: "KI für die Software, die Sie schon haben",
      text: "Somicus soll wiederkehrende Büroarbeit direkt in Ihrer bestehenden Software erledigen. Aufgaben kommen aus E‑Mails, Dokumenten und anderen Tools, und Ihr Team gibt sie frei.",
      button: "Pilotpartner werden",
      link: "So funktioniert es",
      pilotLine: "Jetzt in der Pilotphase",
    },
    demo: {
      aria: "Interaktive Simulation",
      steps: [
        { label: "Eingang", caption: "Somicus sortiert, was hereinkommt. Dringendes steht oben." },
        { label: "Lesen", caption: "Somicus liest die E‑Mail und erkennt die wichtigen Angaben." },
        { label: "Abgleichen", caption: "Somicus vergleicht sie mit Ihren Stammdaten. Fehlendes wird markiert." },
        { label: "Eintragen", caption: "Somicus bedient Ihre Software und legt den Auftrag als Entwurf an." },
        { label: "Freigeben", caption: "Ihr Team vergleicht E‑Mail und Entwurf und entscheidet." },
      ],
      inbox: {
        title: "Eingang",
        items: [
          { source: "Kalender", text: "Liste offener Aufträge für Freitag", urgency: "Diese Woche", rank: 2 },
          { source: "Kundenformular", text: "Auftrag 1992 bitte auf Mittwoch verschieben", urgency: "Heute", rank: 1 },
          { source: "E‑Mail", text: "Therme ausgefallen, Mieter ohne Heizung", urgency: "Dringend", rank: 0 },
        ],
      },
      mail: {
        from: "Hausverwaltung Beispiel",
        subject: "Therme ausgefallen",
        body: [
          { text: "Guten Tag, in der " },
          { text: "Musterstraße 12, Stiege 2", mark: true },
          { text: " ist seit heute Früh die " },
          { text: "Therme ausgefallen", mark: true },
          { text: ". Die Mieter haben " },
          { text: "keine Heizung", mark: true },
          { text: ". Bitte schicken Sie so bald wie möglich jemanden vorbei." },
        ],
      },
      match: {
        title: "Somicus gleicht ab",
        rows: [
          { label: "Kunde", value: "Hausverwaltung Beispiel", note: "Gefunden als Nr. 3107" },
          { label: "Adresse", value: "Musterstraße 12, Stiege 2", note: "Gehört zu diesem Kunden" },
          { label: "Tätigkeit", value: "Therme prüfen", note: "Kein offener Auftrag dazu" },
          { label: "Dringlichkeit", value: "Hoch", note: "Vorschlag, weil Heizung fehlt" },
          { label: "Kontakt vor Ort", value: "Fehlt", note: "Bitte ergänzen", open: true },
        ],
      },
      legacy: {
        title: "Auftragsverwaltung",
        menu: ["Datei", "Bearbeiten", "Stammdaten", "Auftrag", "Hilfe"],
        buttons: { new: "Neu", search: "Suchen", save: "Speichern" },
        columns: ["Nr.", "Kunde", "Tätigkeit", "Status"],
        rows: [
          ["1987", "Muster KG", "Wartung Heizung", "Offen"],
          ["1992", "Beispiel GmbH", "Boiler tauschen", "Geplant"],
          ["2003", "Café Muster", "Abfluss reinigen", "Offen"],
          ["2036", "Muster Immobilien", "Wartung Therme", "Geplant"],
        ],
        dialog: "Neuer Auftrag",
        fields: [
          { label: "Kundennr.", value: "3107" },
          { label: "Adresse", value: "Musterstraße 12, Stiege 2" },
          { label: "Tätigkeit", value: "Therme prüfen" },
          { label: "Priorität", value: "Hoch" },
          { label: "Kontakt", value: "offen" },
        ],
        newRow: ["2041", "Hausverw. Beispiel", "Therme prüfen"],
        draft: "Entwurf",
        approved: "Freigegeben",
      },
      review: {
        title: "Auftrag 2041 freigeben?",
        source: "In der E‑Mail",
        entry: "Im Entwurf",
        rows: [
          { source: "Hausverwaltung Beispiel", entry: "Kunde 3107" },
          { source: "Musterstraße 12, Stiege 2", entry: "Musterstraße 12, Stiege 2" },
          { source: "Therme ausgefallen", entry: "Therme prüfen" },
          { source: "keine Heizung", entry: "Priorität hoch" },
          { source: "Kein Kontakt genannt", entry: "Kontakt offen", open: true },
        ],
        approve: "Freigeben",
        discard: "Verwerfen",
        approvedText: "Auftrag 2041 ist freigegeben.",
        discardedText: "Der Entwurf wurde verworfen.",
        replay: "Noch einmal ansehen",
      },
      note: "Simulation zum Ausprobieren. So soll Somicus arbeiten.",
    },
    mission: {
      h2: "Ihre Software kann bleiben",
      text: "Viele Betriebe arbeiten seit Jahren mit Software, die zu ihnen passt. Anfragen kommen aber per E‑Mail, Telefon oder Dokument und werden von Hand übertragen, weil neue Tools an diese Programme oft nicht herankommen. Somicus soll diese Arbeit übernehmen und Ihr Team entlasten.",
      points: [
        {
          lead: "Ihr System bleibt führend",
          body: "Somicus ergänzt die vorhandene Software und ersetzt sie nicht.",
        },
        {
          lead: "Verbindet Ihre Tools",
          body: "E‑Mail, Kalender, Formulare und andere Programme sollen sich Schritt für Schritt anbinden lassen.",
        },
        {
          lead: "Ihr Team entscheidet",
          body: "Somicus bereitet Änderungen vor. Menschen prüfen sie und geben sie frei.",
        },
      ],
    },
    workflow: {
      h2: "Ein Auftrag, drei Wege",
      text: "Jede Software funktioniert anders. Der Adapter kennt den passenden Weg, die Aufgabe bleibt dieselbe.",
      task: "Auftrag anlegen",
      facts: ["Kunde 3107", "Musterstraße 12", "Therme prüfen"],
      routes: [
        {
          route: "Über die Oberfläche",
          title: "Auftragsverwaltung",
          lines: [
            { label: "Kundennr.", value: "3107" },
            { label: "Adresse", value: "Musterstraße 12" },
            { label: "Tätigkeit", value: "Therme prüfen" },
          ],
          steps: ["Neu anklicken", "Felder ausfüllen", "Speichern und prüfen"],
        },
        {
          route: "Über die Tastatur",
          title: "AUFTRAG ERFASSEN",
          lines: [
            { label: "KDNR", value: "003107" },
            { label: "ORT", value: "MUSTERSTR. 12" },
            { label: "ARBEIT", value: "THERME PRUEFEN" },
          ],
          steps: ["F2 für neuen Auftrag", "Werte eintippen", "F10 zum Speichern"],
        },
        {
          route: "Über einen Import",
          title: "Datenimport",
          lines: [
            { label: "Datei", value: "auftrag_2041.xml" },
            { label: "Gelesen", value: "1 Auftrag, 3 Felder" },
            { label: "Ergebnis", value: "Entwurf angelegt" },
          ],
          steps: ["Datei erzeugen", "Import starten", "Ergebnis prüfen"],
        },
      ],
    },
    engine: {
      h2: "Fünf Bausteine auf einem gemeinsamen Kern",
      text: "So wird aus einer Aufgabe eine geprüfte Eingabe in Ihrer Software.",
      blocks: [
        {
          name: "Eingang",
          subtitle: "Input Layer",
          job: "Nimmt Aufgaben aus E‑Mails, Dokumenten, Formularen und anderen Tools an.",
        },
        {
          name: "Verständnis",
          subtitle: "Intelligence Layer",
          job: "Versteht die Aufgabe, schlägt eine Dringlichkeit vor und berücksichtigt die Regeln Ihres Betriebs.",
        },
        {
          name: "Ablauf",
          subtitle: "Workflow Engine",
          job: "Legt fest, welche Schritte in welcher Reihenfolge nötig sind.",
        },
        {
          name: "Ausführung",
          subtitle: "Execution Layer",
          job: "Arbeitet in Ihrer Software, über eine Schnittstelle, einen Import oder die Bedienoberfläche.",
        },
        {
          name: "Kontrolle",
          subtitle: "Control Layer",
          job: "Zeigt, was sich ändern soll, und hält offene Fragen fest. Ihr Team gibt frei.",
        },
      ],
      note: "Wenn es eine geeignete Schnittstelle gibt, nutzen wir sie. Wenn nicht, prüfen wir den Weg über die Bedienoberfläche.",
      ui: {
        inbox: [
          { from: "Kundenformular", text: "Termin bitte verschieben" },
          { from: "E‑Mail", text: "Therme ausgefallen, Musterstraße 12" },
          { from: "Dokument", text: "Bestellung.pdf" },
          { from: "Kalender", text: "Wöchentliche Auftragsliste" },
        ],
        facts: [
          { label: "Aufgabe", value: "Serviceauftrag anlegen" },
          { label: "Kunde", value: "Hausverwaltung Beispiel" },
          { label: "Vorgeschlagene Dringlichkeit", value: "Hoch, Heizungsausfall" },
        ],
        missing: "Kontakt vor Ort fehlt",
        steps: ["Kunde suchen", "Auftrag öffnen", "Felder ausfüllen", "Als Entwurf speichern"],
        paths: ["Schnittstelle", "Import", "Oberfläche"],
        pathNote: "Nutzt den stabilsten verfügbaren Weg",
        confirmTitle: "Auftrag 2041 freigeben?",
        confirmText: "Somicus möchte einen neuen Serviceauftrag in Ihrer Software anlegen.",
        confirmNo: "Verwerfen",
        confirmYes: "Freigeben",
      },
    },
    security: {
      h2: "Kontrolle ist Teil des Produkts",
      text: "Diese Grundsätze gelten für unsere Entwicklung und für jeden Pilot.",
      points: [
        {
          lead: "Zuerst Testdaten",
          body: "Ein Pilot beginnt mit erfundenen oder ausdrücklich freigegebenen Daten. Echte Daten brauchen eine eigene Freigabe.",
        },
        {
          lead: "Begrenzter Zugriff",
          body: "Somicus soll nur die Quellen und Programme nutzen, die wir mit Ihnen vereinbaren.",
        },
        {
          lead: "Entwurf vor Buchung",
          body: "Ihr Team prüft jede Änderung, bevor sie gültig wird.",
        },
        {
          lead: "Klare Datenwege",
          body: "Vor dem Start halten wir schriftlich fest, welche Daten verarbeitet werden, wo das passiert und welche Anbieter beteiligt sind.",
        },
      ],
    },
    pilot: {
      h2: "Wir suchen unsere ersten Pilotpartner",
      text: "Somicus ist in Entwicklung. Wir möchten mit kleinen Betrieben in Österreich an einem echten Ablauf arbeiten und herausfinden, was im Alltag wirklich hilft.",
      fitHeading: "Das passt gut, wenn Sie",
      fitItems: [
        "mit einer Branchensoftware unter Windows arbeiten",
        "regelmäßig dieselben Angaben von Hand eintragen",
        "eine Person haben, die uns den Ablauf zeigen kann",
      ],
      stepsHeading: "So läuft es ab",
      steps: [
        {
          lead: "Kennenlernen",
          body: "In etwa 20 Minuten sprechen wir über Ihre Software und den Ablauf.",
        },
        {
          lead: "Ablauf ansehen",
          body: "Wir gehen typische Fälle gemeinsam mit Testdaten durch.",
        },
        {
          lead: "Technik prüfen",
          body: "Wir testen, ob eine Anbindung möglich ist, und sagen Ihnen das Ergebnis offen.",
        },
        {
          lead: "Begleitet testen",
          body: "Wenn es passt, testen wir einen Ablauf gemeinsam in einer Testumgebung.",
        },
      ],
      contact: {
        hint: "Schreiben Sie uns kurz, welche Software Sie nutzen und welche Aufgabe im Alltag viel Zeit kostet.",
        button: "Gespräch anfragen",
        mailSubject: "Pilotanfrage Somicus",
        mailBody:
          "Hallo,\n\nwir interessieren uns für einen Pilot mit Somicus.\n\nBetrieb:\nSoftware (optional):\nAufgabe / Ablauf:\n",
      },
    },
  },
  en: {
    meta: {
      title: "Somicus | Automation infrastructure for existing business software",
      description:
        "Somicus is building automation for existing business software, without a system change. Now in the pilot phase.",
    },
    hero: {
      h1: "AI for the software you already have",
      text: "Somicus should do recurring office work directly in your existing software. Tasks come from emails, documents and other tools, and your team approves them.",
      button: "Become a pilot partner",
      link: "How it works",
      pilotLine: "Now in the pilot phase",
    },
    demo: {
      aria: "Interactive simulation",
      steps: [
        { label: "Inbox", caption: "Somicus sorts what comes in. Urgent work goes to the top." },
        { label: "Read", caption: "Somicus reads the email and finds the important details." },
        { label: "Match", caption: "Somicus compares them with your records. Missing details are marked." },
        { label: "Enter", caption: "Somicus operates your software and saves the order as a draft." },
        { label: "Approve", caption: "Your team compares the email with the draft and decides." },
      ],
      inbox: {
        title: "Inbox",
        items: [
          { source: "Calendar", text: "List of open orders for Friday", urgency: "This week", rank: 2 },
          { source: "Customer form", text: "Please move order 1992 to Wednesday", urgency: "Today", rank: 1 },
          { source: "Email", text: "Boiler not working, tenants without heating", urgency: "Urgent", rank: 0 },
        ],
      },
      mail: {
        from: "Beispiel Property Mgmt",
        subject: "Boiler not working",
        body: [
          { text: "Hello, at " },
          { text: "Musterstraße 12, staircase 2", mark: true },
          { text: " the " },
          { text: "boiler stopped working", mark: true },
          { text: " this morning. The tenants have " },
          { text: "no heating", mark: true },
          { text: ". Please send someone as soon as possible." },
        ],
      },
      match: {
        title: "Somicus compares",
        rows: [
          { label: "Client", value: "Beispiel Property Mgmt", note: "Found as no. 3107" },
          { label: "Address", value: "Musterstraße 12, staircase 2", note: "Belongs to this client" },
          { label: "Job", value: "Check boiler", note: "No open order for this" },
          { label: "Urgency", value: "High", note: "Suggested, no heating" },
          { label: "On-site contact", value: "Missing", note: "Please add", open: true },
        ],
      },
      legacy: {
        title: "Order management",
        menu: ["File", "Edit", "Records", "Order", "Help"],
        buttons: { new: "New", search: "Search", save: "Save" },
        columns: ["No.", "Client", "Job", "Status"],
        rows: [
          ["1987", "Muster KG", "Heating service", "Open"],
          ["1992", "Beispiel GmbH", "Replace boiler", "Planned"],
          ["2003", "Café Muster", "Clean drain", "Open"],
          ["2036", "Muster Immobilien", "Boiler service", "Planned"],
        ],
        dialog: "New order",
        fields: [
          { label: "Client no.", value: "3107" },
          { label: "Address", value: "Musterstraße 12, staircase 2" },
          { label: "Job", value: "Check boiler" },
          { label: "Priority", value: "High" },
          { label: "Contact", value: "open" },
        ],
        newRow: ["2041", "Beispiel Prop. Mgmt", "Check boiler"],
        draft: "Draft",
        approved: "Approved",
      },
      review: {
        title: "Approve order 2041?",
        source: "In the email",
        entry: "In the draft",
        rows: [
          { source: "Beispiel Property Mgmt", entry: "Client 3107" },
          { source: "Musterstraße 12, staircase 2", entry: "Musterstraße 12, staircase 2" },
          { source: "boiler stopped working", entry: "Check boiler" },
          { source: "no heating", entry: "High priority" },
          { source: "No contact given", entry: "Contact open", open: true },
        ],
        approve: "Approve",
        discard: "Discard",
        approvedText: "Order 2041 is approved.",
        discardedText: "The draft was discarded.",
        replay: "Watch again",
      },
      note: "A simulation to try out. This is how Somicus should work.",
    },
    mission: {
      h2: "Keep the software you have",
      text: "Many businesses have used the same software for years because it fits them. But requests arrive by email, phone or document and are typed in by hand, because new tools often cannot reach these programs. Somicus should take over this work and give your team more time.",
      points: [
        {
          lead: "Your system stays in charge",
          body: "Somicus adds to your current software and does not replace it.",
        },
        {
          lead: "Connects your tools",
          body: "Email, calendar, forms and other programs should be connected step by step.",
        },
        {
          lead: "Your team decides",
          body: "Somicus prepares changes. People check and approve them.",
        },
      ],
    },
    workflow: {
      h2: "One order, three routes",
      text: "Every software works differently. The adapter knows the right route, and the task stays the same.",
      task: "Create an order",
      facts: ["Client 3107", "Musterstraße 12", "Check boiler"],
      routes: [
        {
          route: "Through the screen",
          title: "Order management",
          lines: [
            { label: "Client no.", value: "3107" },
            { label: "Address", value: "Musterstraße 12" },
            { label: "Job", value: "Check boiler" },
          ],
          steps: ["Click New", "Fill in the fields", "Save and check"],
        },
        {
          route: "Through the keyboard",
          title: "ENTER ORDER",
          lines: [
            { label: "CLIENT", value: "003107" },
            { label: "PLACE", value: "MUSTERSTR. 12" },
            { label: "JOB", value: "CHECK BOILER" },
          ],
          steps: ["F2 for a new order", "Type the values", "F10 to save"],
        },
        {
          route: "Through an import",
          title: "Data import",
          lines: [
            { label: "File", value: "order_2041.xml" },
            { label: "Read", value: "1 order, 3 fields" },
            { label: "Result", value: "Draft saved" },
          ],
          steps: ["Create the file", "Start the import", "Check the result"],
        },
      ],
    },
    engine: {
      h2: "Five building blocks on one shared core",
      text: "This is how a task becomes a checked entry in your software.",
      blocks: [
        {
          name: "Input Layer",
          job: "Receives tasks from emails, documents, forms and other tools.",
        },
        {
          name: "Intelligence Layer",
          job: "Understands the task, suggests how urgent it is and follows the rules of your business.",
        },
        { name: "Workflow Engine", job: "Decides which steps are needed, and in which order." },
        {
          name: "Execution Layer",
          job: "Works in your software through an interface, an import or the user interface.",
        },
        {
          name: "Control Layer",
          job: "Shows what should change and records open questions. Your team approves.",
        },
      ],
      note: "If a suitable interface exists, we use it. If not, we check whether we can work through the user interface.",
      ui: {
        inbox: [
          { from: "Customer form", text: "Please change the date" },
          { from: "Email", text: "Boiler not working, Musterstraße 12" },
          { from: "Document", text: "Order.pdf" },
          { from: "Calendar", text: "Weekly order list" },
        ],
        facts: [
          { label: "Task", value: "Create service order" },
          { label: "Client", value: "Beispiel Property Mgmt" },
          { label: "Suggested urgency", value: "High, heating failure" },
        ],
        missing: "On-site contact is missing",
        steps: ["Find the client", "Open an order", "Fill in the fields", "Save as a draft"],
        paths: ["Interface", "Import", "Screen"],
        pathNote: "Uses the most stable path available",
        confirmTitle: "Approve order 2041?",
        confirmText: "Somicus would like to create a new service order in your software.",
        confirmNo: "Discard",
        confirmYes: "Approve",
      },
    },
    security: {
      h2: "Control is part of the product",
      text: "These principles guide our development and every pilot.",
      points: [
        {
          lead: "Test data first",
          body: "A pilot starts with fictional data or data that you have clearly approved. Real data needs a separate approval.",
        },
        {
          lead: "Limited access",
          body: "Somicus should only use the sources and programs that we agree on with you.",
        },
        {
          lead: "Draft before booking",
          body: "Your team checks each change before it becomes valid.",
        },
        {
          lead: "Clear data paths",
          body: "Before we start, we put in writing which data is processed, where this happens and which providers are involved.",
        },
      ],
    },
    pilot: {
      h2: "We are looking for our first pilot partners",
      text: "Somicus is in development. We want to work with small businesses in Austria on a real workflow and find out what helps in daily work.",
      fitHeading: "It is a good fit if you",
      fitItems: [
        "use industry software on Windows",
        "often enter the same kind of details by hand",
        "have someone who can show us the workflow",
      ],
      stepsHeading: "How it works",
      steps: [
        { lead: "First call", body: "We talk about your software and workflow for about 20 minutes." },
        { lead: "Review the workflow", body: "We go through typical cases together with test data." },
        {
          lead: "Technical check",
          body: "We test whether a connection is possible and tell you the result openly.",
        },
        {
          lead: "Supervised test",
          body: "If it fits, we test one workflow together in a test environment.",
        },
      ],
      contact: {
        hint: "Tell us briefly which software you use and which task takes up your time.",
        button: "Request a call",
        mailSubject: "Somicus pilot request",
        mailBody:
          "Hello,\n\nwe are interested in a pilot with Somicus.\n\nCompany:\nSoftware (optional):\nTask / workflow:\n",
      },
    },
  },
};
