import type { Locale } from "@/lib/site";

export interface LandingCopy {
  meta: { title: string; description: string };
  hero: { h1: string; text: string; button: string; link: string; pilotLine: string };
  mission: { h2: string; text: string; points: { lead: string; body: string }[] };
  workflow: {
    h2: string;
    text: string;
    /** Name of the switch */
    compare: string;
    today: string;
    after: string;
    lanes: [string, string];
    /** Singular and plural */
    unit: [string, string];
    /** The last step always stays with the team. */
    steps: { today: string; after: string }[];
    note: string;
  };
  engine: {
    h2: string;
    text: string;
    pathsTitle: string;
    /** From the best way to the last one */
    paths: { name: string; when: string; body: string }[];
    rulesTitle: string;
    rulesText: string;
    rules: string[];
  };
  security: { h2: string; text: string; points: { lead: string; body: string }[] };
  pilot: {
    h2: string;
    text: string;
    fitHeading: string;
    fitItems: string[];
    stepsHeading: string;
    steps: { lead: string; body: string }[];
    contact: Record<
      | "hint"
      | "direct"
      | "name"
      | "email"
      | "software"
      | "optional"
      | "task"
      | "privacy"
      | "privacyLink"
      | "button"
      | "sending"
      | "sentTitle"
      | "sentText"
      | "mailTitle"
      | "mailText"
      | "mailButton"
      | "mailSubject",
      string
    >;
  };
}

export const LANDING_COPY: Record<Locale, LandingCopy> = {
  de: {
    meta: {
      title: "Somicus | Automatisierungsinfrastruktur für bestehende Unternehmenssoftware",
      description: "Somicus entwickelt Automatisierung für bestehende Unternehmenssoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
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
      h2: "Das soll Somicus Ihnen abnehmen",
      text: "Ob Auftrag, Bestellung oder Schadensmeldung: Wer macht was, heute und mit Somicus?",
      compare: "Vergleich",
      today: "Heute",
      after: "Mit Somicus",
      lanes: ["Ihr Team", "Somicus"],
      unit: ["Schritt", "Schritte"],
      steps: [
        { today: "Nachricht lesen", after: "Nachricht lesen" },
        { today: "Passende Daten suchen", after: "Passende Daten suchen" },
        { today: "Fehlende Angaben bemerken", after: "Fehlende Angaben markieren" },
        { today: "Angaben abtippen", after: "Angaben eintragen" },
        { today: "Eintrag speichern", after: "Entwurf speichern" },
        { today: "Eintrag kontrollieren", after: "Prüfen und freigeben" },
      ],
      note: "Ihre Software bleibt dieselbe. Ob sie für Somicus geeignet ist, prüfen wir vorab.",
    },
    engine: {
      h2: "So kommt Somicus in Ihre Software",
      text: "Nicht jedes Programm lässt sich gleich anbinden. Deshalb prüfen wir vorab, was bei Ihnen möglich ist, und sagen es Ihnen offen.",
      pathsTitle: "Der zuverlässigste Weg zuerst",
      paths: [
        { name: "Anbindung", when: "Am liebsten", body: "Ihr Programm nimmt Daten direkt an." },
        { name: "Import", when: "Sonst", body: "Ihr Programm liest eine Datei ein, die Somicus vorbereitet." },
        { name: "Bildschirm", when: "Wenn beides fehlt", body: "Somicus bedient Ihr Programm wie ein Mensch, mit Maus und Tastatur." },
      ],
      rulesTitle: "Nach den Regeln Ihres Betriebs",
      rulesText: "Sie sollen festlegen, was bei Ihnen gilt. Zum Beispiel:",
      rules: [
        "Dringendes steht immer oben",
        "Bei neuen Kunden zuerst nachfragen",
        "Preise ändert nur die Leitung",
        "Nichts gilt ohne Freigabe",
      ],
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
        hint: "Welche Aufgabe kostet Sie im Alltag viel Zeit?",
        direct: "Oder schreiben Sie uns direkt:",
        name: "Name",
        email: "E‑Mail",
        software: "Welche Software nutzen Sie?",
        optional: "freiwillig",
        task: "Um welche Aufgabe geht es?",
        privacy: "Bitte schicken Sie noch keine Kundendaten mit. Wie wir Ihre Angaben verwenden, steht im",
        privacyLink: "Datenschutz",
        button: "Gespräch anfragen",
        sending: "Wird gesendet",
        sentTitle: "Danke, Ihre Anfrage ist da",
        sentText: "Wir melden uns per E‑Mail bei Ihnen.",
        mailTitle: "Bitte noch per E‑Mail absenden",
        mailText: "Das Formular konnte Ihre Anfrage gerade nicht zustellen. Wir haben Ihre Angaben in eine fertige E‑Mail übernommen.",
        mailButton: "E‑Mail öffnen",
        mailSubject: "Pilotanfrage Somicus",
      },
    },
  },
  en: {
    meta: {
      title: "Somicus | Automation infrastructure for existing business software",
      description: "Somicus is building automation for existing business software, without a system change. Now in the pilot phase.",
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
      h2: "What Somicus should take off your hands",
      text: "An order, a booking or a damage report: who does what, today and with Somicus?",
      compare: "Comparison",
      today: "Today",
      after: "With Somicus",
      lanes: ["Your team", "Somicus"],
      unit: ["step", "steps"],
      steps: [
        { today: "Read the message", after: "Read the message" },
        { today: "Find the matching records", after: "Find the matching records" },
        { today: "Notice missing details", after: "Mark missing details" },
        { today: "Type in the details", after: "Enter the details" },
        { today: "Save the entry", after: "Save a draft" },
        { today: "Check the entry", after: "Check and approve" },
      ],
      note: "Your software stays the same. We check in advance whether it is suitable for Somicus.",
    },
    engine: {
      h2: "How Somicus gets into your software",
      text: "Not every program can be connected in the same way. We check in advance what is possible for you and tell you openly.",
      pathsTitle: "The most reliable way first",
      paths: [
        { name: "Connection", when: "Preferred", body: "Your program accepts data directly." },
        { name: "Import", when: "Otherwise", body: "Your program reads a file that Somicus prepares." },
        { name: "Screen", when: "If both are missing", body: "Somicus operates your program like a person, with mouse and keyboard." },
      ],
      rulesTitle: "By the rules of your business",
      rulesText: "You should decide what applies in your business. For example:",
      rules: [
        "Urgent work is always at the top",
        "Ask first when a client is new",
        "Only management changes prices",
        "Nothing counts without approval",
      ],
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
        hint: "Which task takes up a lot of your time?",
        direct: "Or write to us directly:",
        name: "Name",
        email: "Email",
        software: "Which software do you use?",
        optional: "optional",
        task: "Which task is it about?",
        privacy: "Please do not send any customer data yet. How we use your details is explained in our",
        privacyLink: "privacy policy",
        button: "Request a call",
        sending: "Sending",
        sentTitle: "Thank you, we have your request",
        sentText: "We will reply to you by email.",
        mailTitle: "Please send it by email",
        mailText: "The form could not deliver your request just now. We have put your details into a ready email.",
        mailButton: "Open email",
        mailSubject: "Somicus pilot request",
      },
    },
  },
};
