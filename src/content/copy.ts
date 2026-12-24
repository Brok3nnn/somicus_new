import type { Locale } from "@/lib/site";

export interface RouteExample {
  route: string;
  title: string;
  lines: { label: string; value: string }[];
  /** How this adapter gets the order into the program. */
  steps: string[];
}

export interface EngineBlock {
  name: string;
  job: string;
}

export interface LandingCopy {
  meta: { title: string; description: string };
  hero: { h1: string; text: string; button: string; link: string; pilotLine: string };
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
    mission: {
      h2: "Ihre Software kann bleiben",
      text: "Viele Betriebe arbeiten seit Jahren mit Software, die zu ihnen passt. Anfragen kommen aber per E‑Mail, Telefon oder Dokument und werden von Hand übertragen, weil neue Tools an diese Programme oft nicht herankommen. Somicus soll diese Arbeit übernehmen und Ihr Team entlasten.",
      points: [
        {
          lead: "Kein Systemwechsel",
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
      text: "Jede Software funktioniert anders, deshalb geht Somicus den Weg, der zu Ihrem Programm passt. Ob Ihre Software geeignet ist, prüfen wir vorab.",
      task: "Auftrag anlegen",
      facts: ["Kunde 3107", "Musterstraße 12", "Therme prüfen"],
      routes: [
        {
          route: "Mit Maus und Fenstern",
          title: "Auftragsverwaltung",
          lines: [
            { label: "Kundennr.", value: "3107" },
            { label: "Adresse", value: "Musterstraße 12" },
            { label: "Tätigkeit", value: "Therme prüfen" },
          ],
          steps: ["Neu anklicken", "Felder ausfüllen", "Speichern und prüfen"],
        },
        {
          route: "Mit der Tastatur",
          title: "AUFTRAG ERFASSEN",
          lines: [
            { label: "KDNR", value: "003107" },
            { label: "ORT", value: "MUSTERSTR. 12" },
            { label: "ARBEIT", value: "THERME PRUEFEN" },
          ],
          steps: ["F2 für neuen Auftrag", "Werte eintippen", "F10 zum Speichern"],
        },
        {
          route: "Mit einem Import",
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
      h2: "Fünf Bausteine, ein klarer Ablauf",
      text: "So wird aus einer Nachricht ein geprüfter Eintrag in Ihrer Software.",
      blocks: [
        {
          name: "Eingang",
          job: "Nimmt Aufgaben aus E‑Mails, Dokumenten, Formularen und anderen Tools an.",
        },
        {
          name: "Verständnis",
          job: "Versteht die Aufgabe, schlägt eine Dringlichkeit vor und berücksichtigt die Regeln Ihres Betriebs.",
        },
        {
          name: "Ablauf",
          job: "Legt fest, welche Schritte in welcher Reihenfolge nötig sind.",
        },
        {
          name: "Ausführung",
          job: "Trägt die Angaben in Ihre Software ein, über eine direkte Anbindung, einen Import oder wie ein Mensch am Bildschirm.",
        },
        {
          name: "Kontrolle",
          job: "Zeigt, was sich ändern soll, und hält offene Fragen fest. Ihr Team gibt frei.",
        },
      ],
      note: "Hat Ihre Software eine direkte Anbindung, nutzen wir sie. Wenn nicht, prüfen wir, ob Somicus sie wie ein Mensch am Bildschirm bedienen kann.",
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
        paths: ["Anbindung", "Import", "Bildschirm"],
        pathNote: "Nutzt den zuverlässigsten Weg",
        confirmTitle: "Auftrag 2041 freigeben?",
        confirmText: "Somicus möchte einen neuen Serviceauftrag in Ihrer Software anlegen.",
        confirmNo: "Verwerfen",
        confirmYes: "Freigeben",
      },
    },
    security: {
      h2: "Was mit Ihren Daten passiert",
      text: "Antworten auf Fragen, die Sie uns vor einem Pilot stellen sollten.",
      points: [
        {
          lead: "Wo werden meine Daten verarbeitet?",
          body: "Für Pilotprojekte mit echten Daten planen wir die KI-Verarbeitung in der EU. Welche Anbieter beteiligt sind, halten wir vor dem Start schriftlich fest.",
        },
        {
          lead: "Wird KI mit meinen Daten trainiert?",
          body: "Nur, wenn Sie ausdrücklich zustimmen. Auch das halten wir vor dem Start schriftlich fest.",
        },
        {
          lead: "Was passiert, wenn Somicus etwas falsch versteht?",
          body: "Somicus legt zuerst nur einen Entwurf an. Ihr Team vergleicht ihn mit der Nachricht und kann ihn verwerfen.",
        },
        {
          lead: "Kann ich sehen, was Somicus gemacht hat?",
          body: "Das ist fest eingeplant. Jeder Schritt soll so festgehalten werden, dass Sie ihn später nachvollziehen können.",
        },
        {
          lead: "Worauf hat Somicus Zugriff?",
          body: "Nur auf die Quellen und Programme, die wir mit Ihnen vereinbaren.",
        },
        {
          lead: "Brauchen Sie für den Test echte Daten?",
          body: "Nein. Ein Pilot beginnt mit erfundenen oder ausdrücklich freigegebenen Daten.",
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
    mission: {
      h2: "Keep the software you have",
      text: "Many businesses have used the same software for years because it fits them. But requests arrive by email, phone or document and are typed in by hand, because new tools often cannot reach these programs. Somicus should take over this work and give your team more time.",
      points: [
        {
          lead: "No system change",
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
      text: "Every software works differently, so Somicus takes the route that fits your program. We check first whether your software is suitable.",
      task: "Create an order",
      facts: ["Client 3107", "Musterstraße 12", "Check boiler"],
      routes: [
        {
          route: "With mouse and windows",
          title: "Order management",
          lines: [
            { label: "Client no.", value: "3107" },
            { label: "Address", value: "Musterstraße 12" },
            { label: "Job", value: "Check boiler" },
          ],
          steps: ["Click New", "Fill in the fields", "Save and check"],
        },
        {
          route: "With the keyboard",
          title: "ENTER ORDER",
          lines: [
            { label: "CLIENT", value: "003107" },
            { label: "PLACE", value: "MUSTERSTR. 12" },
            { label: "JOB", value: "CHECK BOILER" },
          ],
          steps: ["F2 for a new order", "Type the values", "F10 to save"],
        },
        {
          route: "With an import",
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
      h2: "Five building blocks, one clear process",
      text: "This is how a message becomes a checked entry in your software.",
      blocks: [
        {
          name: "Inbox",
          job: "Receives tasks from emails, documents, forms and other tools.",
        },
        {
          name: "Understanding",
          job: "Understands the task, suggests how urgent it is and follows the rules of your business.",
        },
        { name: "Planning", job: "Decides which steps are needed, and in which order." },
        {
          name: "Entry",
          job: "Enters the details in your software through a direct connection, an import or like a person at the screen.",
        },
        {
          name: "Control",
          job: "Shows what should change and records open questions. Your team approves.",
        },
      ],
      note: "If your software has a direct connection, we use it. If not, we check whether Somicus can operate it like a person at the screen.",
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
        paths: ["Connection", "Import", "Screen"],
        pathNote: "Uses the most reliable route",
        confirmTitle: "Approve order 2041?",
        confirmText: "Somicus would like to create a new service order in your software.",
        confirmNo: "Discard",
        confirmYes: "Approve",
      },
    },
    security: {
      h2: "What happens to your data",
      text: "Answers to questions that you should ask us before a pilot.",
      points: [
        {
          lead: "Where is my data processed?",
          body: "For pilots with real data, we plan to run the AI processing in the EU. Before we start, we put in writing which providers are involved.",
        },
        {
          lead: "Is AI trained with my data?",
          body: "Only if you clearly agree. We also put this in writing before we start.",
        },
        {
          lead: "What happens if Somicus misunderstands something?",
          body: "Somicus only saves a draft first. Your team compares it with the message and can discard it.",
        },
        {
          lead: "Can I see what Somicus did?",
          body: "This is a fixed part of our plan. Each step should be recorded so that you can check it later.",
        },
        {
          lead: "What can Somicus access?",
          body: "Only the sources and programs that we agree on with you.",
        },
        {
          lead: "Do you need real data for the test?",
          body: "No. A pilot starts with fictional data or data that you have clearly approved.",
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
