import { CONTACT_EMAIL, type Locale } from "@/lib/site";

export interface MessageSegment {
  text: string;
  fieldId?: string;
}

export interface WorkflowField {
  id: string;
  label: string;
  value: string;
}

export interface WorkflowExample {
  id: string;
  tabLabel: string;
  segments: MessageSegment[];
  fields: WorkflowField[];
  openField: {
    label: string;
    value: string;
  };
}

export interface EngineBlock {
  name: string;
  subtitle?: string;
  job: string;
  example: string;
}

export interface LandingCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    h1: string;
    text: string;
    button: string;
    pilotLine: string;
    workflowLink: string;
    pauseFogAria: string;
    resumeFogAria: string;
  };
  mission: {
    h2: string;
    text: string;
    points: { lead: string; body: string }[];
  };
  workflow: {
    h2: string;
    text: string;
    tablistAria: string;
    messageHeading: string;
    draftHeading: string;
    draftFooter: string;
    examples: WorkflowExample[];
  };
  engine: {
    h2: string;
    text: string;
    colBlock: string;
    colJob: string;
    colExample: string;
    blocks: EngineBlock[];
    note: string;
  };
  security: {
    h2: string;
    text: string;
    points: { lead: string; body: string }[];
  };
  pilot: {
    h2: string;
    text: string;
    fitHeading: string;
    fitItems: string[];
    stepsHeading: string;
    steps: { lead: string; body: string }[];
    form: {
      nameLabel: string;
      companyLabel: string;
      emailLabel: string;
      softwareLabel: string;
      messageLabel: string;
      submit: string;
      submitting: string;
      successMessage: string;
      errorMessage: string;
      errorRateLimit: string;
      errorValidation: string;
    };
  };
}

export const LANDING_COPY: Record<Locale, LandingCopy> = {
  de: {
    meta: {
      title: "Somicus | Automatisierungsinfrastruktur für bestehende Unternehmenssoftware",
      description:
        "Somicus entwickelt Automatisierung für bestehende Branchensoftware, ohne Systemwechsel. Jetzt in der Pilotphase.",
    },
    hero: {
      h1: "Automatisierung für bestehende Unter\u00adnehmens\u00adsoftware",
      text: "Somicus bringt Angaben aus E-Mails und PDFs als prüfbaren Entwurf in die Software, die Ihr Betrieb schon nutzt.",
      button: "Pilotpartner werden",
      pilotLine: "Jetzt in der Pilotphase",
      workflowLink: "Ablauf ansehen",
      pauseFogAria: "Nebelbewegung anhalten",
      resumeFogAria: "Nebelbewegung fortsetzen",
    },
    mission: {
      h2: "Ihre Software kann bleiben",
      text: "Viele Betriebe arbeiten seit Jahren mit Branchensoftware, die zu ihren Abläufen passt. Neue Aufträge kommen aber per E-Mail oder PDF und werden von Hand übertragen. Ein Systemwechsel ist aufwendig, und oft fehlt eine passende Schnittstelle. Genau diese Lücke wollen wir schließen.",
      points: [
        {
          lead: "Ihr System bleibt führend.",
          body: "Somicus ergänzt die vorhandene Software und ersetzt sie nicht.",
        },
        {
          lead: "Anbindungen lassen sich wiederverwenden.",
          body: "Jede Software bekommt einen eigenen Adapter auf einem gemeinsamen Kern. So soll der nächste Betrieb mit derselben Software schneller starten können.",
        },
        {
          lead: "Ihr Team entscheidet.",
          body: "Somicus bereitet Entwürfe vor. Menschen prüfen sie und geben sie frei.",
        },
      ],
    },
    workflow: {
      h2: "Von der E-Mail zum Entwurf",
      text: "So soll ein Auftrag künftig in Ihre Software kommen. Die Beispiele sind erfunden und zeigen den geplanten Ablauf.",
      tablistAria: "Branchenbeispiele",
      messageHeading: "Eingegangene Nachricht",
      draftHeading: "Entwurf",
      draftFooter: "Entwurf. Wartet auf Prüfung durch Ihr Team.",
      examples: [
        {
          id: "handwerk",
          tabLabel: "Handwerk",
          segments: [
            { text: "Guten Tag, in der " },
            { text: "Musterstraße 12, Stiege 2", fieldId: "ort" },
            { text: ", ist die " },
            { text: "Therme ausgefallen", fieldId: "arbeit" },
            { text: ". Bitte um einen Termin von " },
            { text: "Montag bis Mittwoch am Vormittag", fieldId: "zeitfenster" },
            { text: ". " },
            { text: "Hausverwaltung Beispiel", fieldId: "auftraggeber" },
          ],
          fields: [
            { id: "auftraggeber", label: "Auftraggeber", value: "Hausverwaltung Beispiel" },
            { id: "ort", label: "Ort", value: "Musterstraße 12, Stiege 2" },
            { id: "arbeit", label: "Arbeit", value: "Therme prüfen" },
            { id: "zeitfenster", label: "Zeitfenster", value: "Montag bis Mittwoch, vormittags" },
          ],
          openField: {
            label: "Kontakt vor Ort",
            value: "fehlt, bitte ergänzen",
          },
        },
        {
          id: "transport",
          tabLabel: "Transport",
          segments: [
            { text: "Bitte um Übernahme von " },
            { text: "12 Europaletten", fieldId: "ladung" },
            { text: ", gesamt " },
            { text: "6.400 kg", fieldId: "gewicht" },
            { text: ", von " },
            { text: "Wels nach Passau", fieldId: "strecke" },
            { text: ". Ladung am " },
            { text: "Donnerstag um 7:30 Uhr", fieldId: "ladetermin" },
            { text: "." },
          ],
          fields: [
            { id: "strecke", label: "Strecke", value: "Wels nach Passau" },
            { id: "ladung", label: "Ladung", value: "12 Europaletten" },
            { id: "gewicht", label: "Gewicht", value: "6.400 kg" },
            { id: "ladetermin", label: "Ladetermin", value: "Donnerstag, 7:30 Uhr" },
          ],
          openField: {
            label: "Ladereferenz",
            value: "fehlt, bitte ergänzen",
          },
        },
        {
          id: "entsorgung",
          tabLabel: "Entsorgung",
          segments: [
            { text: "Wir brauchen am " },
            { text: "Freitag", fieldId: "lieferung" },
            { text: " eine " },
            { text: "Mulde mit 7 m³", fieldId: "behaelter" },
            { text: " für " },
            { text: "reinen Bauschutt", fieldId: "material" },
            { text: " auf der Baustelle " },
            { text: "Beispielgasse 4", fieldId: "ort" },
            { text: "." },
          ],
          fields: [
            { id: "behaelter", label: "Behälter", value: "Mulde, 7 m³" },
            { id: "material", label: "Material", value: "reiner Bauschutt" },
            { id: "ort", label: "Ort", value: "Beispielgasse 4" },
            { id: "lieferung", label: "Lieferung", value: "Freitag" },
          ],
          openField: {
            label: "Abholtermin",
            value: "fehlt, bitte ergänzen",
          },
        },
        {
          id: "tischlerei",
          tabLabel: "Tischlerei",
          segments: [
            { text: "Wir nehmen Ihr " },
            { text: "Angebot A-100", fieldId: "angebot" },
            { text: " an. Bitte alle " },
            { text: "vier Türen", fieldId: "positionen" },
            { text: " in " },
            { text: "Eiche geölt", fieldId: "ausfuehrung" },
            { text: ". Das Aufmaß machen wir gerne " },
            { text: "nächste Woche", fieldId: "aufmass" },
            { text: "." },
          ],
          fields: [
            { id: "angebot", label: "Angebot", value: "A-100" },
            { id: "positionen", label: "Positionen", value: "4 Türen" },
            { id: "ausfuehrung", label: "Ausführung", value: "Eiche, geölt" },
            { id: "aufmass", label: "Aufmaß", value: "nächste Woche" },
          ],
          openField: {
            label: "Liefertermin",
            value: "fehlt, bitte ergänzen",
          },
        },
      ],
    },
    engine: {
      h2: "Fünf Bausteine auf einem gemeinsamen Kern",
      text: "Jeder Baustein hat eine klare Aufgabe. Rechts sehen Sie, was mit der Anfrage der Hausverwaltung passieren soll.",
      colBlock: "Baustein",
      colJob: "Aufgabe",
      colExample: "Im Beispiel",
      blocks: [
        {
          name: "Eingang",
          subtitle: "Input Layer",
          job: "Nimmt E-Mails und Dokumente aus Quellen an, die Sie freigeben.",
          example: "Die Anfrage zur Therme kommt an.",
        },
        {
          name: "Verständnis",
          subtitle: "Intelligence Layer",
          job: "Liest die Angaben aus und berücksichtigt die Regeln Ihres Betriebs.",
          example: "Adresse und Zeitfenster sind erkannt. Der Kontakt vor Ort fehlt.",
        },
        {
          name: "Ablauf",
          subtitle: "Workflow Engine",
          job: "Legt die nächsten Arbeitsschritte fest.",
          example: "Ein Serviceauftrag soll als Entwurf angelegt werden.",
        },
        {
          name: "Ausführung",
          subtitle: "Execution Layer",
          job: "Überträgt die Daten über eine Schnittstelle, einen Import oder die Bedienoberfläche.",
          example: "Der Entwurf wird in der vorhandenen Software angelegt.",
        },
        {
          name: "Kontrolle",
          subtitle: "Control Layer",
          job: "Zeigt Quelle, Entwurf und offene Fragen. Ihr Team gibt frei.",
          example: "Das Büro ergänzt den Kontakt und prüft den Auftrag.",
        },
      ],
      note: "Wenn es eine geeignete Schnittstelle gibt, nutzen wir sie. Wenn nicht, prüfen wir den Weg über die Bedienoberfläche.",
    },
    security: {
      h2: "Kontrolle ist Teil des Produkts",
      text: "Diese Grundsätze gelten für unsere Entwicklung und für jeden Pilot.",
      points: [
        {
          lead: "Zuerst Testdaten.",
          body: "Ein Pilot beginnt mit erfundenen oder ausdrücklich freigegebenen Daten. Echte Daten brauchen eine eigene Freigabe.",
        },
        {
          lead: "Begrenzter Zugriff.",
          body: "Somicus soll nur die Quellen und Programme nutzen, die wir mit Ihnen vereinbaren.",
        },
        {
          lead: "Entwurf vor Buchung.",
          body: "Ihr Team prüft jeden Entwurf, bevor daraus ein Auftrag wird.",
        },
        {
          lead: "Klare Datenwege.",
          body: "Vor dem Start halten wir schriftlich fest, welche Daten verarbeitet werden, wo das passiert und welche Anbieter beteiligt sind.",
        },
      ],
    },
    pilot: {
      h2: "Wir suchen unsere ersten Pilotpartner",
      text: "Somicus ist in Entwicklung. Wir möchten mit kleinen Betrieben in Österreich an einem echten Ablauf arbeiten und herausfinden, was im Alltag wirklich hilft.",
      fitHeading: "Das passt gut, wenn Sie",
      fitItems: [
        "regelmäßig Angaben aus E-Mails oder PDFs abtippen",
        "mit einer Branchensoftware unter Windows arbeiten",
        "eine Person haben, die uns den Ablauf zeigen kann",
      ],
      stepsHeading: "So läuft es ab:",
      steps: [
        {
          lead: "Kennenlernen.",
          body: "In etwa 20 Minuten sprechen wir über Ihre Software und den Ablauf.",
        },
        {
          lead: "Ablauf ansehen.",
          body: "Wir gehen typische Fälle gemeinsam mit Testdaten durch.",
        },
        {
          lead: "Technik prüfen.",
          body: "Wir testen, ob eine Anbindung möglich ist, und sagen Ihnen das Ergebnis offen.",
        },
        {
          lead: "Begleitet testen.",
          body: "Wenn es passt, testen wir einen Ablauf gemeinsam in einer Testumgebung.",
        },
      ],
      form: {
        nameLabel: "Name",
        companyLabel: "Betrieb",
        emailLabel: "E-Mail",
        softwareLabel: "Software (optional)",
        messageLabel: "Welche Aufgabe kostet Sie Zeit?",
        submit: "Gespräch anfragen",
        submitting: "Wird gesendet ...",
        successMessage: "Danke für Ihre Nachricht. Wir melden uns per E-Mail.",
        errorMessage: `Das hat nicht geklappt. Bitte versuchen Sie es noch einmal oder schreiben Sie uns direkt an ${CONTACT_EMAIL}.`,
        errorRateLimit: `Zu viele Anfragen in kurzer Zeit. Bitte versuchen Sie es später noch einmal oder schreiben Sie direkt an ${CONTACT_EMAIL}.`,
        errorValidation:
          "Bitte füllen Sie Name, Betrieb, eine gültige E-Mail-Adresse und Ihre Nachricht aus.",
      },
    },
  },
  en: {
    meta: {
      title: "Somicus | Automation infrastructure for existing business software",
      description:
        "Somicus is building automation for existing industry software, without a system change. Now in the pilot phase.",
    },
    hero: {
      h1: "Automation for existing business software",
      text: "Somicus turns details from emails and PDFs into drafts that you can check, in the software your business already uses.",
      button: "Become a pilot partner",
      pilotLine: "Now in the pilot phase",
      workflowLink: "See the workflow",
      pauseFogAria: "Pause fog motion",
      resumeFogAria: "Resume fog motion",
    },
    mission: {
      h2: "Keep the software you have",
      text: "Many businesses have used the same industry software for years because it fits their work. But new orders arrive by email or PDF, and someone types them in by hand. Changing the system takes a lot of effort, and a suitable interface is often missing. We want to close this gap.",
      points: [
        {
          lead: "Your system stays in charge.",
          body: "Somicus adds to your current software and does not replace it.",
        },
        {
          lead: "Connections can be reused.",
          body: "Each software gets its own adapter on a shared core. The next business with the same software should be able to start faster.",
        },
        {
          lead: "Your team decides.",
          body: "Somicus prepares drafts. People check and approve them.",
        },
      ],
    },
    workflow: {
      h2: "From email to draft",
      text: "This is how an order should reach your software in the future. The examples are fictional and show the planned workflow.",
      tablistAria: "Industry examples",
      messageHeading: "Incoming message",
      draftHeading: "Draft",
      draftFooter: "Draft. Waiting for your team to check it.",
      examples: [
        {
          id: "trades",
          tabLabel: "Trades",
          segments: [
            { text: "Hello, the " },
            { text: "boiler", fieldId: "job" },
            { text: " at " },
            { text: "Musterstraße 12, staircase 2", fieldId: "location" },
            { text: ", has stopped working. Please send someone on " },
            { text: "a morning from Monday to Wednesday", fieldId: "time" },
            { text: ". " },
            { text: "Beispiel Property Management", fieldId: "client" },
          ],
          fields: [
            { id: "client", label: "Client", value: "Beispiel Property Management" },
            { id: "location", label: "Location", value: "Musterstraße 12, staircase 2" },
            { id: "job", label: "Job", value: "Check boiler" },
            { id: "time", label: "Time", value: "Monday to Wednesday, morning" },
          ],
          openField: {
            label: "On-site contact",
            value: "missing, please add",
          },
        },
        {
          id: "transport",
          tabLabel: "Transport",
          segments: [
            { text: "Please collect " },
            { text: "12 Euro pallets", fieldId: "cargo" },
            { text: ", " },
            { text: "6,400 kg", fieldId: "weight" },
            { text: " in total, from " },
            { text: "Wels and deliver them to Passau", fieldId: "route" },
            { text: ". Loading is on " },
            { text: "Thursday at 7:30", fieldId: "loading" },
            { text: "." },
          ],
          fields: [
            { id: "route", label: "Route", value: "Wels to Passau" },
            { id: "cargo", label: "Cargo", value: "12 Euro pallets" },
            { id: "weight", label: "Weight", value: "6,400 kg" },
            { id: "loading", label: "Loading", value: "Thursday, 7:30" },
          ],
          openField: {
            label: "Loading reference",
            value: "missing, please add",
          },
        },
        {
          id: "waste",
          tabLabel: "Waste",
          segments: [
            { text: "We need a " },
            { text: "7 m³ skip", fieldId: "container" },
            { text: " for " },
            { text: "clean rubble", fieldId: "material" },
            { text: " on " },
            { text: "Friday", fieldId: "delivery" },
            { text: " at the site at " },
            { text: "Beispielgasse 4", fieldId: "location" },
            { text: "." },
          ],
          fields: [
            { id: "container", label: "Container", value: "Skip, 7 m³" },
            { id: "material", label: "Material", value: "Clean rubble" },
            { id: "location", label: "Location", value: "Beispielgasse 4" },
            { id: "delivery", label: "Delivery", value: "Friday" },
          ],
          openField: {
            label: "Collection date",
            value: "missing, please add",
          },
        },
        {
          id: "joinery",
          tabLabel: "Joinery",
          segments: [
            { text: "We accept your " },
            { text: "quote A-100", fieldId: "quote" },
            { text: ". Please make all " },
            { text: "four doors", fieldId: "items" },
            { text: " in " },
            { text: "oiled oak", fieldId: "finish" },
            { text: ". You can take the measurements " },
            { text: "next week", fieldId: "measurement" },
            { text: "." },
          ],
          fields: [
            { id: "quote", label: "Quote", value: "A-100" },
            { id: "items", label: "Items", value: "4 doors" },
            { id: "finish", label: "Finish", value: "Oiled oak" },
            { id: "measurement", label: "Measurement", value: "Next week" },
          ],
          openField: {
            label: "Delivery date",
            value: "missing, please add",
          },
        },
      ],
    },
    engine: {
      h2: "Five building blocks on one shared core",
      text: "Each building block has one clear job. On the right you can see what should happen to the request from the property manager.",
      colBlock: "Building block",
      colJob: "Job",
      colExample: "In the example",
      blocks: [
        {
          name: "Input Layer",
          job: "Receives emails and documents from sources that you approve.",
          example: "The boiler request arrives.",
        },
        {
          name: "Intelligence Layer",
          job: "Reads the details and follows the rules of your business.",
          example: "The address and time are clear. The on-site contact is missing.",
        },
        {
          name: "Workflow Engine",
          job: "Decides which steps come next.",
          example: "A service order should be created as a draft.",
        },
        {
          name: "Execution Layer",
          job: "Transfers the data through an interface, an import or the user interface.",
          example: "The draft is created in the existing software.",
        },
        {
          name: "Control Layer",
          job: "Shows the source, the draft and open questions. Your team approves.",
          example: "The office adds the contact and checks the order.",
        },
      ],
      note: "If a suitable interface exists, we use it. If not, we check whether we can work through the user interface.",
    },
    security: {
      h2: "Control is part of the product",
      text: "These principles guide our development and every pilot.",
      points: [
        {
          lead: "Test data first.",
          body: "A pilot starts with fictional data or data that you have clearly approved. Real data needs a separate approval.",
        },
        {
          lead: "Limited access.",
          body: "Somicus should only use the sources and programs that we agree on with you.",
        },
        {
          lead: "Draft before booking.",
          body: "Your team checks each draft before it becomes an order.",
        },
        {
          lead: "Clear data paths.",
          body: "Before we start, we put in writing which data is processed, where this happens and which providers are involved.",
        },
      ],
    },
    pilot: {
      h2: "We are looking for our first pilot partners",
      text: "Somicus is in development. We want to work with small businesses in Austria on a real workflow and find out what helps in daily work.",
      fitHeading: "It is a good fit if you",
      fitItems: [
        "often type details from emails or PDFs into your software",
        "use industry software on Windows",
        "have someone who can show us the workflow",
      ],
      stepsHeading: "How it works:",
      steps: [
        {
          lead: "First call.",
          body: "We talk about your software and workflow for about 20 minutes.",
        },
        {
          lead: "Review the workflow.",
          body: "We go through typical cases together with test data.",
        },
        {
          lead: "Technical check.",
          body: "We test whether a connection is possible and tell you the result openly.",
        },
        {
          lead: "Supervised test.",
          body: "If it fits, we test one workflow together in a test environment.",
        },
      ],
      form: {
        nameLabel: "Name",
        companyLabel: "Company",
        emailLabel: "Email",
        softwareLabel: "Software (optional)",
        messageLabel: "Which task takes up your time?",
        submit: "Request a call",
        submitting: "Sending ...",
        successMessage: "Thank you for your message. We will reply by email.",
        errorMessage: `Something went wrong. Please try again or write to us at ${CONTACT_EMAIL}.`,
        errorRateLimit: `Too many requests in a short time. Please try again later or write directly to ${CONTACT_EMAIL}.`,
        errorValidation:
          "Please fill in your name, company, a valid email address and your message.",
      },
    },
  },
};
