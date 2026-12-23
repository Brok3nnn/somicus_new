import type { Locale } from "@/lib/site";

export interface DemoTask {
  /** What happens in the old program: new order, moved date or a report. */
  kind: "create" | "move" | "report";
  source: string;
  urgency: string;
  urgent?: boolean;
  text: string;
  /** What Somicus does in the old software, one line per step. */
  log: string[];
  reply: string;
  confirm?: string;
  done?: string;
}

export interface LegacyLabels {
  title: string;
  menu: string[];
  fields: { customer: string; address: string; job: string; status: string };
  values: { customer: string; address: string; job: string; draft: string; approved: string };
  columns: string[];
  rows: { no: string; customer: string; open: string; date: string }[];
  movedDate: string;
}

export interface AdapterExample {
  trade: string;
  title: string;
  fields: { label: string; value: string }[];
}

export interface EngineBlock {
  name: string;
  subtitle?: string;
  job: string;
}

export interface LandingCopy {
  meta: { title: string; description: string };
  hero: { h1: string; text: string; button: string; link: string; pilotLine: string };
  demo: {
    aria: string;
    inbox: string;
    layer: string;
    software: string;
    ready: string;
    approve: string;
    discard: string;
    discarded: string;
    note: string;
    tasks: DemoTask[];
    legacy: LegacyLabels;
  };
  mission: { h2: string; text: string; points: { lead: string; body: string }[] };
  workflow: {
    h2: string;
    text: string;
    command: string;
    layer: string;
    note: string;
    examples: AdapterExample[];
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
    photoAlt: string;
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
      text: "Somicus soll wiederkehrende Büroarbeit direkt in Ihrer bestehenden Software erledigen. Aufgaben kommen aus E-Mails, Dokumenten und anderen Tools, und Ihr Team gibt sie frei.",
      button: "Pilotpartner werden",
      link: "So funktioniert es",
      pilotLine: "Jetzt in der Pilotphase",
    },
    demo: {
      aria: "Interaktive Simulation",
      inbox: "Eingang im Betrieb",
      layer: "Somicus",
      software: "Ihre bestehende Software",
      ready: "Bereit",
      approve: "Freigeben",
      discard: "Verwerfen",
      discarded: "Verworfen. In der Software wurde nichts geändert.",
      note: "Simulation zum Ausprobieren, mit erfundenen Daten. So soll Somicus arbeiten.",
      tasks: [
        {
          kind: "create",
          source: "E-Mail",
          urgency: "Dringend",
          urgent: true,
          text: "Therme ausgefallen, Musterstraße 12. Bitte rasch um einen Termin.",
          log: ["Erkennt einen Heizungsausfall", "Findet den Kunden", "Trägt den Auftrag ein", "Speichert als Entwurf"],
          reply: "Auftrag 2041 ist als Entwurf angelegt und als dringend markiert.",
          confirm: "Auftrag 2041 freigeben?",
          done: "Auftrag 2041 ist freigegeben.",
        },
        {
          kind: "move",
          source: "Kundenformular",
          urgency: "Heute",
          text: "Bitte den Auftrag 1992 auf Mittwoch, 8 Uhr verschieben.",
          log: ["Erkennt eine Terminänderung", "Findet den Auftrag 1992", "Bereitet den neuen Termin vor"],
          reply: "Der neue Termin ist vorbereitet.",
          confirm: "Termin auf Mittwoch, 8 Uhr ändern?",
          done: "Der Termin ist geändert.",
        },
        {
          kind: "report",
          source: "Kalender",
          urgency: "Diese Woche",
          text: "Jeden Freitag: Aufträge melden, die länger als 14 Tage offen sind.",
          log: ["Öffnet die Auftragsliste", "Liest die Spalte Offen seit", "Stellt die Liste zusammen"],
          reply: "Drei Aufträge sind länger als 14 Tage offen: 1987, 1992 und 2003.",
        },
      ],
      legacy: {
        title: "Auftragsverwaltung",
        menu: ["Datei", "Bearbeiten", "Stammdaten", "Auftrag", "Hilfe"],
        fields: { customer: "Kunde", address: "Adresse", job: "Tätigkeit", status: "Status" },
        values: {
          customer: "Hausverwaltung Beispiel",
          address: "Musterstraße 12",
          job: "Therme prüfen",
          draft: "Entwurf",
          approved: "Freigegeben",
        },
        columns: ["Nr.", "Kunde", "Offen seit", "Termin"],
        rows: [
          { no: "1987", customer: "Muster KG", open: "21 Tage", date: "Mo 9:00" },
          { no: "1992", customer: "Beispiel GmbH", open: "18 Tage", date: "Di 14:00" },
          { no: "2003", customer: "Café Muster", open: "16 Tage", date: "Do 10:00" },
          { no: "2036", customer: "Muster Immobilien", open: "3 Tage", date: "Fr 8:00" },
        ],
        movedDate: "Mi 8:00",
      },
    },
    mission: {
      h2: "Ihre Software kann bleiben",
      text: "Viele Betriebe arbeiten seit Jahren mit Software, die zu ihnen passt. Anfragen kommen aber per E-Mail, Telefon oder Dokument und werden von Hand übertragen, weil neue Tools an diese Programme oft nicht herankommen. Somicus soll diese Arbeit übernehmen und Ihr Team entlasten.",
      points: [
        {
          lead: "Ihr System bleibt führend",
          body: "Somicus ergänzt die vorhandene Software und ersetzt sie nicht.",
        },
        {
          lead: "Verbindet Ihre Tools",
          body: "E-Mail, Kalender, Formulare und andere Programme sollen sich Schritt für Schritt anbinden lassen.",
        },
        {
          lead: "Ihr Team entscheidet",
          body: "Somicus bereitet Änderungen vor. Menschen prüfen sie und geben sie frei.",
        },
      ],
    },
    workflow: {
      h2: "Eine Aufgabe, jede Software",
      text: "Somicus versteht die Aufgabe. Der passende Adapter weiß, wo sie in der jeweiligen Software erledigt wird.",
      command: "Neuen Auftrag anlegen",
      layer: "Somicus übersetzt",
      note: "Die Programme und Daten sind erfunden und zeigen das geplante Prinzip.",
      examples: [
        {
          trade: "Handwerk",
          title: "Service 7",
          fields: [
            { label: "Kunde", value: "Hausverwaltung Beispiel" },
            { label: "Arbeit", value: "Therme prüfen" },
            { label: "Termin", value: "Montag, vormittags" },
          ],
        },
        {
          trade: "Transport",
          title: "DISPO",
          fields: [
            { label: "STRECKE", value: "WELS - PASSAU" },
            { label: "LADUNG", value: "12 EUROPALETTEN" },
            { label: "GEWICHT", value: "6.400 KG" },
          ],
        },
        {
          trade: "Tischlerei",
          title: "Werkstatt Plus",
          fields: [
            { label: "Angebot", value: "A-100" },
            { label: "Positionen", value: "4 Türen" },
            { label: "Ausführung", value: "Eiche, geölt" },
          ],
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
          job: "Nimmt Aufgaben aus E-Mails, Dokumenten, Formularen und anderen Tools an.",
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
          { from: "E-Mail", text: "Therme ausgefallen, Musterstraße 12" },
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
      photoAlt: "Mitarbeiter am Schreibtisch in einem kleinen Betrieb mit Lagerregal",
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
      inbox: "Incoming work",
      layer: "Somicus",
      software: "Your existing software",
      ready: "Ready",
      approve: "Approve",
      discard: "Discard",
      discarded: "Discarded. Nothing was changed in the software.",
      note: "A simulation to try out, with fictional data. This is how Somicus should work.",
      tasks: [
        {
          kind: "create",
          source: "Email",
          urgency: "Urgent",
          urgent: true,
          text: "The boiler at Musterstraße 12 has stopped working. Please send someone soon.",
          log: ["Detects a heating failure", "Finds the client", "Enters the order", "Saves it as a draft"],
          reply: "Order 2041 is saved as a draft and marked as urgent.",
          confirm: "Approve order 2041?",
          done: "Order 2041 is approved.",
        },
        {
          kind: "move",
          source: "Customer form",
          urgency: "Today",
          text: "Please move order 1992 to Wednesday, 8:00.",
          log: ["Detects a date change", "Finds order 1992", "Prepares the new date"],
          reply: "The new date is prepared.",
          confirm: "Change the date to Wednesday, 8:00?",
          done: "The date is changed.",
        },
        {
          kind: "report",
          source: "Calendar",
          urgency: "This week",
          text: "Every Friday: report orders that have been open for more than 14 days.",
          log: ["Opens the order list", "Reads the column Open for", "Puts the list together"],
          reply: "Three orders have been open for more than 14 days: 1987, 1992 and 2003.",
        },
      ],
      legacy: {
        title: "Order management",
        menu: ["File", "Edit", "Records", "Order", "Help"],
        fields: { customer: "Client", address: "Address", job: "Job", status: "Status" },
        values: {
          customer: "Beispiel Property Mgmt",
          address: "Musterstraße 12",
          job: "Check boiler",
          draft: "Draft",
          approved: "Approved",
        },
        columns: ["No.", "Client", "Open for", "Date"],
        rows: [
          { no: "1987", customer: "Muster KG", open: "21 days", date: "Mon 9:00" },
          { no: "1992", customer: "Beispiel GmbH", open: "18 days", date: "Tue 14:00" },
          { no: "2003", customer: "Café Muster", open: "16 days", date: "Thu 10:00" },
          { no: "2036", customer: "Muster Immobilien", open: "3 days", date: "Fri 8:00" },
        ],
        movedDate: "Wed 8:00",
      },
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
      h2: "One task, any software",
      text: "Somicus understands the task. The right adapter knows where to do it in each software.",
      command: "Create a new order",
      layer: "Somicus translates",
      note: "The programs and data are fictional and show the planned principle.",
      examples: [
        {
          trade: "Trades",
          title: "Service 7",
          fields: [
            { label: "Client", value: "Beispiel Property Mgmt" },
            { label: "Job", value: "Check boiler" },
            { label: "Date", value: "Monday morning" },
          ],
        },
        {
          trade: "Transport",
          title: "DISPO",
          fields: [
            { label: "ROUTE", value: "WELS - PASSAU" },
            { label: "CARGO", value: "12 EURO PALLETS" },
            { label: "WEIGHT", value: "6,400 KG" },
          ],
        },
        {
          trade: "Joinery",
          title: "Workshop Plus",
          fields: [
            { label: "Quote", value: "A-100" },
            { label: "Items", value: "4 doors" },
            { label: "Finish", value: "Oiled oak" },
          ],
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
      photoAlt: "Employee at a desk in a small business with storage shelves",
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
