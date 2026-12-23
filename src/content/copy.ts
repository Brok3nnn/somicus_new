import type { Locale } from "@/lib/site";

export interface DemoTask {
  label: string;
  prompt: string;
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
    ai: string;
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
        "Somicus entwickelt die Schicht zwischen moderner KI und bestehender Unternehmenssoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
    },
    hero: {
      h1: "KI für die Software, die Sie schon haben",
      text: "Somicus ist die Schicht zwischen moderner KI und bestehender Unternehmenssoftware. Damit KI auch dort lesen, eintragen und Abläufe starten kann, wo eine Schnittstelle fehlt.",
      button: "Pilotpartner werden",
      link: "So funktioniert es",
      pilotLine: "Jetzt in der Pilotphase",
    },
    demo: {
      aria: "Interaktive Simulation",
      ai: "KI-Assistent",
      layer: "Somicus",
      software: "Ihre bestehende Software",
      ready: "Bereit",
      approve: "Freigeben",
      discard: "Verwerfen",
      discarded: "Verworfen. In der Software wurde nichts geändert.",
      note: "Simulation zum Ausprobieren, mit erfundenen Daten. So soll Somicus arbeiten.",
      tasks: [
        {
          label: "Auftrag anlegen",
          prompt: "Lege für die Hausverwaltung Beispiel einen Serviceauftrag an. Therme ausgefallen, Musterstraße 12.",
          log: ["Öffnet einen neuen Auftrag", "Findet den Kunden", "Trägt Adresse und Tätigkeit ein", "Speichert als Entwurf"],
          reply: "Der Auftrag 2041 ist als Entwurf angelegt.",
          confirm: "Auftrag 2041 freigeben?",
          done: "Auftrag 2041 ist freigegeben.",
        },
        {
          label: "Daten abfragen",
          prompt: "Welche Aufträge sind länger als 14 Tage offen?",
          log: ["Öffnet die Auftragsliste", "Liest die Spalte Offen seit", "Vergleicht die Werte"],
          reply: "Drei Aufträge sind länger als 14 Tage offen: 1987, 1992 und 2003.",
        },
        {
          label: "Termin ändern",
          prompt: "Verschiebe den Auftrag 1992 auf Mittwoch, 8 Uhr.",
          log: ["Sucht den Auftrag 1992", "Öffnet das Feld Termin", "Bereitet den neuen Termin vor"],
          reply: "Der neue Termin ist vorbereitet.",
          confirm: "Termin auf Mittwoch, 8 Uhr ändern?",
          done: "Der Termin ist geändert.",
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
      text: "Viele Betriebe arbeiten seit Jahren mit Software, die zu ihnen passt. Moderne KI kommt an diese Programme oft nicht heran, weil eine passende Schnittstelle fehlt. Ein Systemwechsel ist teuer und dauert lange. Somicus soll beides verbinden.",
      points: [
        {
          lead: "Ihr System bleibt führend",
          body: "Somicus ergänzt die vorhandene Software und ersetzt sie nicht.",
        },
        {
          lead: "Offen für verschiedene KI",
          body: "Der Kern ist nicht an ein einzelnes KI-Modell oder ein einzelnes Programm gebunden.",
        },
        {
          lead: "Ihr Team entscheidet",
          body: "Somicus bereitet Änderungen vor. Menschen prüfen sie und geben sie frei.",
        },
      ],
    },
    workflow: {
      h2: "Ein Befehl für jede Software",
      text: "Die KI sagt, was zu tun ist. Der passende Somicus-Adapter weiß, wo es in der jeweiligen Software steht.",
      command: "Lege einen neuen Auftrag an",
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
          job: "Nimmt Aufgaben von KI-Assistenten, aus E-Mails, Dokumenten und anderen Systemen an.",
        },
        {
          name: "Verständnis",
          subtitle: "Intelligence Layer",
          job: "Versteht die Aufgabe und berücksichtigt die Regeln Ihres Betriebs.",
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
          { from: "KI-Assistent", text: "Lege einen Serviceauftrag an" },
          { from: "E-Mail", text: "Therme ausgefallen, Musterstraße 12" },
          { from: "Dokument", text: "Bestellung.pdf" },
          { from: "Anderes System", text: "Neuer Kunde wurde erfasst" },
        ],
        facts: [
          { label: "Aufgabe", value: "Serviceauftrag anlegen" },
          { label: "Kunde", value: "Hausverwaltung Beispiel" },
          { label: "Regel", value: "Heizungsausfall zuerst" },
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
        "KI nutzen möchten, ohne das System zu wechseln",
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
        "Somicus is building the layer between modern AI and existing business software, without a system change. Now in the pilot phase.",
    },
    hero: {
      h1: "AI for the software you already have",
      text: "Somicus is the layer between modern AI and existing business software. It is built so that AI can read, enter data and start workflows, even where an interface is missing.",
      button: "Become a pilot partner",
      link: "How it works",
      pilotLine: "Now in the pilot phase",
    },
    demo: {
      aria: "Interactive simulation",
      ai: "AI assistant",
      layer: "Somicus",
      software: "Your existing software",
      ready: "Ready",
      approve: "Approve",
      discard: "Discard",
      discarded: "Discarded. Nothing was changed in the software.",
      note: "A simulation to try out, with fictional data. This is how Somicus should work.",
      tasks: [
        {
          label: "Create an order",
          prompt: "Create a service order for Beispiel Property Management. The boiler at Musterstraße 12 has stopped working.",
          log: ["Opens a new order", "Finds the client", "Enters the address and job", "Saves it as a draft"],
          reply: "Order 2041 is saved as a draft.",
          confirm: "Approve order 2041?",
          done: "Order 2041 is approved.",
        },
        {
          label: "Look up data",
          prompt: "Which orders have been open for more than 14 days?",
          log: ["Opens the order list", "Reads the column Open for", "Compares the values"],
          reply: "Three orders have been open for more than 14 days: 1987, 1992 and 2003.",
        },
        {
          label: "Change a date",
          prompt: "Move order 1992 to Wednesday, 8:00.",
          log: ["Searches for order 1992", "Opens the date field", "Prepares the new date"],
          reply: "The new date is prepared.",
          confirm: "Change the date to Wednesday, 8:00?",
          done: "The date is changed.",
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
      text: "Many businesses have used the same software for years because it fits them. Modern AI often cannot reach these programs, because a suitable interface is missing. A system change is expensive and takes a long time. Somicus should connect the two.",
      points: [
        {
          lead: "Your system stays in charge",
          body: "Somicus adds to your current software and does not replace it.",
        },
        {
          lead: "Open to different AI",
          body: "The core is not tied to a single AI model or a single program.",
        },
        {
          lead: "Your team decides",
          body: "Somicus prepares changes. People check and approve them.",
        },
      ],
    },
    workflow: {
      h2: "One command for any software",
      text: "The AI says what to do. The right Somicus adapter knows where to find it in each software.",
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
          job: "Receives tasks from AI assistants, emails, documents and other systems.",
        },
        {
          name: "Intelligence Layer",
          job: "Understands the task and follows the rules of your business.",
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
          { from: "AI assistant", text: "Create a service order" },
          { from: "Email", text: "Boiler not working, Musterstraße 12" },
          { from: "Document", text: "Order.pdf" },
          { from: "Other system", text: "A new client was added" },
        ],
        facts: [
          { label: "Task", value: "Create service order" },
          { label: "Client", value: "Beispiel Property Mgmt" },
          { label: "Rule", value: "Heating failures first" },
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
        "want to use AI without a system change",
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
