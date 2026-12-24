import type { Locale } from "@/lib/site";

export interface DemoExample {
  trade: string;
  /** Title bar colour of the invented old program */
  bar: string;
  inbox: { source: string; text: string; urgency: string; rank: number }[];
  /** Plain and marked parts take turns, starting with a plain one. */
  mail: { from: string; subject: string; body: string[] };
  match: { label: string; value: string; note: string; open?: boolean }[];
  legacy: {
    title: string;
    columns: string[];
    rows: string[][];
    dialog: string;
    fields: { label: string; value: string }[];
    newRow: string[];
  };
  review: { source: string; entry: string; open?: boolean }[];
}

export interface DemoCopy {
  aria: string;
  pick: string;
  steps: { label: string; caption: string }[];
  inboxTitle: string;
  matchTitle: string;
  menu: string[];
  buttons: { new: string; search: string; save: string };
  draft: string;
  approved: string;
  review: {
    title: string;
    source: string;
    entry: string;
    approve: string;
    discard: string;
    approvedText: string;
    discardedText: string;
    replay: string;
  };
  note: string;
  examples: DemoExample[];
}

const pairs = (rows: string[][]) => rows.map(([label, value]) => ({ label, value }));
/** The last row is always the detail that nobody mentioned. */
const matches = (rows: string[][]) =>
  rows.map(([label, value, note], i) => ({ label, value, note, open: i === rows.length - 1 }));
const checks = (rows: string[][]) =>
  rows.map(([source, entry], i) => ({ source, entry, open: i === rows.length - 1 }));
const inbox = (rows: [string, string, string, number][]) =>
  rows.map(([source, text, urgency, rank]) => ({ source, text, urgency, rank }));

export const DEMO_COPY: Record<Locale, DemoCopy> = {
  de: {
    aria: "Interaktive Simulation",
    pick: "Beispiel aus Ihrer Branche",
    steps: [
      { label: "Eingang", caption: "Somicus sortiert, was hereinkommt. Dringendes steht oben." },
      { label: "Lesen", caption: "Somicus liest die Nachricht und erkennt die wichtigen Angaben." },
      { label: "Abgleichen", caption: "Somicus vergleicht sie mit Ihren Stammdaten. Fehlendes wird markiert." },
      { label: "Eintragen", caption: "Somicus bedient Ihre Software und legt einen Entwurf an." },
      { label: "Freigeben", caption: "Ihr Team vergleicht Nachricht und Entwurf und entscheidet." },
    ],
    inboxTitle: "Eingang",
    matchTitle: "Somicus gleicht ab",
    menu: ["Datei", "Bearbeiten", "Stammdaten", "Auftrag", "Hilfe"],
    buttons: { new: "Neu", search: "Suchen", save: "Speichern" },
    draft: "Entwurf",
    approved: "Freigegeben",
    review: {
      title: "Auftrag 2041 freigeben?",
      source: "In der Nachricht",
      entry: "Im Entwurf",
      approve: "Freigeben",
      discard: "Verwerfen",
      approvedText: "Auftrag 2041 ist freigegeben.",
      discardedText: "Der Entwurf wurde verworfen.",
      replay: "Noch einmal ansehen",
    },
    note: "Simulation zum Ausprobieren. So soll Somicus arbeiten.",
    examples: [
      {
        trade: "Handwerk",
        bar: "#33527f",
        inbox: inbox([
          ["Kalender", "Liste offener Aufträge für Freitag", "Diese Woche", 2],
          ["Kundenformular", "Auftrag 1992 bitte auf Mittwoch verschieben", "Heute", 1],
          ["E‑Mail", "Therme ausgefallen, Mieter ohne Heizung", "Dringend", 0],
        ]),
        mail: {
          from: "Hausverwaltung Beispiel",
          subject: "Therme ausgefallen",
          body: ["Guten Tag, in der ", "Musterstraße 12, Stiege 2", " ist seit heute Früh die ", "Therme ausgefallen", ". Die Mieter haben ", "keine Heizung", ". Bitte schicken Sie so bald wie möglich jemanden vorbei."],
        },
        match: matches([
          ["Kunde", "Hausverwaltung Beispiel", "Gefunden als Nr. 3107"],
          ["Adresse", "Musterstraße 12, Stiege 2", "Gehört zu diesem Kunden"],
          ["Tätigkeit", "Therme prüfen", "Kein offener Auftrag dazu"],
          ["Dringlichkeit", "Hoch", "Vorschlag, weil Heizung fehlt"],
          ["Kontakt vor Ort", "Fehlt", "Bitte ergänzen"],
        ]),
        legacy: {
          title: "Auftragsverwaltung",
          columns: ["Nr.", "Kunde", "Tätigkeit", "Status"],
          rows: [
            ["1987", "Muster KG", "Wartung Heizung", "Offen"],
            ["1992", "Beispiel GmbH", "Boiler tauschen", "Geplant"],
            ["2003", "Café Muster", "Abfluss reinigen", "Offen"],
            ["2036", "Muster Immobilien", "Wartung Therme", "Geplant"],
          ],
          dialog: "Neuer Serviceauftrag",
          fields: pairs([["Kundennr.", "3107"], ["Adresse", "Musterstraße 12, Stiege 2"], ["Tätigkeit", "Therme prüfen"], ["Priorität", "Hoch"], ["Kontakt", "offen"]]),
          newRow: ["2041", "Hausverw. Beispiel", "Therme prüfen"],
        },
        review: checks([
          ["Hausverwaltung Beispiel", "Kunde 3107"],
          ["Musterstraße 12, Stiege 2", "Musterstraße 12, Stiege 2"],
          ["Therme ausgefallen", "Therme prüfen"],
          ["keine Heizung", "Priorität hoch"],
          ["Kein Kontakt genannt", "Kontakt offen"],
        ]),
      },
      {
        trade: "Transport",
        bar: "#2f5d50",
        inbox: inbox([
          ["E‑Mail", "Preisanfrage für nächsten Monat", "Diese Woche", 2],
          ["Kundenportal", "Lieferschein zu Auftrag 1992 fehlt", "Heute", 1],
          ["PDF", "Frachtauftrag, Ladung morgen Früh", "Dringend", 0],
        ]),
        mail: {
          from: "Muster Logistik GmbH",
          subject: "Frachtauftrag",
          body: ["Bitte übernehmen Sie ", "12 Europaletten, 6.400 kg", " von ", "Wels nach Passau", ". Die Ladung ist ", "morgen um 7:30 Uhr", " bereit. Bitte um kurze Bestätigung."],
        },
        match: matches([
          ["Auftraggeber", "Muster Logistik GmbH", "Gefunden als Nr. 4120"],
          ["Strecke", "Wels nach Passau", "Beide Orte erkannt"],
          ["Ladung", "12 Europaletten, 6.400 kg", "Angaben vollständig"],
          ["Ladetermin", "Morgen, 7:30 Uhr", "Dringend, weil schon morgen"],
          ["Ladereferenz", "Fehlt", "Bitte ergänzen"],
        ]),
        legacy: {
          title: "Disposition",
          columns: ["Nr.", "Auftraggeber", "Strecke", "Status"],
          rows: [
            ["1987", "Muster KG", "Linz, Graz", "Geplant"],
            ["1992", "Beispiel GmbH", "Wien, Brünn", "Unterwegs"],
            ["2003", "Muster Handel", "Wels, Salzburg", "Offen"],
            ["2036", "Beispiel Bau", "Steyr, Wien", "Geplant"],
          ],
          dialog: "Neuer Transportauftrag",
          fields: pairs([["Kundennr.", "4120"], ["Strecke", "Wels nach Passau"], ["Ladung", "12 EPAL, 6.400 kg"], ["Laden", "Morgen, 7:30 Uhr"], ["Referenz", "offen"]]),
          newRow: ["2041", "Muster Logistik", "Wels, Passau"],
        },
        review: checks([
          ["Muster Logistik GmbH", "Kunde 4120"],
          ["Wels nach Passau", "Wels nach Passau"],
          ["12 Europaletten, 6.400 kg", "12 EPAL, 6.400 kg"],
          ["morgen um 7:30 Uhr", "Morgen, 7:30 Uhr"],
          ["Keine Referenz genannt", "Referenz offen"],
        ]),
      },
      {
        trade: "Entsorgung",
        bar: "#6b5230",
        inbox: inbox([
          ["E‑Mail", "Frage zur letzten Rechnung", "Diese Woche", 2],
          ["Telefonnotiz", "Abholung am Bauhof verschieben", "Heute", 1],
          ["Webformular", "Mulde für morgen bestellt", "Dringend", 0],
        ]),
        mail: {
          from: "Beispiel Bau GmbH",
          subject: "Mulde bestellen",
          body: ["Wir brauchen ", "morgen", " eine ", "Mulde mit 7 m³ für reinen Bauschutt", " auf der Baustelle ", "Beispielgasse 4", ". Bitte vor dem Tor abstellen."],
        },
        match: matches([
          ["Kunde", "Beispiel Bau GmbH", "Gefunden als Nr. 2218"],
          ["Baustelle", "Beispielgasse 4", "Neue Baustelle, wird ergänzt"],
          ["Behälter", "Mulde, 7 m³, Bauschutt", "Größe und Material erkannt"],
          ["Lieferung", "Morgen", "Dringend, weil schon morgen"],
          ["Abholtermin", "Fehlt", "Bitte ergänzen"],
        ]),
        legacy: {
          title: "Containerdienst",
          columns: ["Nr.", "Kunde", "Behälter", "Status"],
          rows: [
            ["1987", "Muster KG", "Container 10 m³", "Aufgestellt"],
            ["1992", "Gemeinde Muster", "Mulde 5 m³", "Abholen"],
            ["2003", "Muster Bau", "Mulde 7 m³", "Geplant"],
            ["2036", "Café Muster", "Container 1 m³", "Offen"],
          ],
          dialog: "Neuer Lieferauftrag",
          fields: pairs([["Kundennr.", "2218"], ["Baustelle", "Beispielgasse 4"], ["Behälter", "Mulde 7 m³, Bauschutt"], ["Lieferung", "Morgen"], ["Abholung", "offen"]]),
          newRow: ["2041", "Beispiel Bau", "Mulde 7 m³"],
        },
        review: checks([
          ["Beispiel Bau GmbH", "Kunde 2218"],
          ["Beispielgasse 4", "Beispielgasse 4"],
          ["7 m³, reiner Bauschutt", "Mulde 7 m³, Bauschutt"],
          ["morgen", "Lieferung morgen"],
          ["Keine Abholung genannt", "Abholung offen"],
        ]),
      },
      {
        trade: "Tischlerei",
        bar: "#5a4a7d",
        inbox: inbox([
          ["E‑Mail", "Katalog für neue Beschläge", "Diese Woche", 2],
          ["E‑Mail vom Lieferanten", "Eichenplatten kommen später", "Heute", 1],
          ["E‑Mail vom Kunden", "Angebot A-100 angenommen", "Dringend", 0],
        ]),
        mail: {
          from: "Familie Muster",
          subject: "Angebot angenommen",
          body: ["Wir nehmen Ihr ", "Angebot A-100", " an. Bitte alle ", "vier Türen in Eiche geölt", ". Zum Ausmessen passt es uns ", "am Montag", ". Wir freuen uns schon."],
        },
        match: matches([
          ["Kunde", "Familie Muster", "Gefunden als Nr. 1054"],
          ["Angebot", "A-100", "Gefunden, noch offen"],
          ["Positionen", "4 Türen, Eiche geölt", "Stimmt mit Angebot überein"],
          ["Aufmaß", "Montag", "Bald, daher weit oben"],
          ["Liefertermin", "Fehlt", "Bitte ergänzen"],
        ]),
        legacy: {
          title: "Werkstattplanung",
          columns: ["Nr.", "Kunde", "Projekt", "Status"],
          rows: [
            ["1987", "Muster KG", "Empfangspult", "In Arbeit"],
            ["1992", "Beispiel GmbH", "Regalwand", "Geplant"],
            ["2003", "Café Muster", "Theke", "Montage"],
            ["2036", "Familie Beispiel", "Küche Nuss", "Aufmaß"],
          ],
          dialog: "Neues Projekt",
          fields: pairs([["Kundennr.", "1054"], ["Angebot", "A-100"], ["Position", "4 Türen, Eiche geölt"], ["Aufmaß", "Montag"], ["Lieferung", "offen"]]),
          newRow: ["2041", "Familie Muster", "4 Türen Eiche"],
        },
        review: checks([
          ["Familie Muster", "Kunde 1054"],
          ["Angebot A-100", "Angebot A-100"],
          ["vier Türen in Eiche geölt", "4 Türen, Eiche geölt"],
          ["am Montag", "Aufmaß Montag"],
          ["Keine Lieferung genannt", "Lieferung offen"],
        ]),
      },
    ],
  },
  en: {
    aria: "Interactive simulation",
    pick: "An example from your trade",
    steps: [
      { label: "Inbox", caption: "Somicus sorts what comes in. Urgent work goes to the top." },
      { label: "Read", caption: "Somicus reads the message and finds the important details." },
      { label: "Match", caption: "Somicus compares them with your records. Missing details are marked." },
      { label: "Enter", caption: "Somicus operates your software and saves a draft." },
      { label: "Approve", caption: "Your team compares the message with the draft and decides." },
    ],
    inboxTitle: "Inbox",
    matchTitle: "Somicus compares",
    menu: ["File", "Edit", "Records", "Order", "Help"],
    buttons: { new: "New", search: "Search", save: "Save" },
    draft: "Draft",
    approved: "Approved",
    review: {
      title: "Approve order 2041?",
      source: "In the message",
      entry: "In the draft",
      approve: "Approve",
      discard: "Discard",
      approvedText: "Order 2041 is approved.",
      discardedText: "The draft was discarded.",
      replay: "Watch again",
    },
    note: "A simulation to try out. This is how Somicus should work.",
    examples: [
      {
        trade: "Trades",
        bar: "#33527f",
        inbox: inbox([
          ["Calendar", "List of open orders for Friday", "This week", 2],
          ["Customer form", "Please move order 1992 to Wednesday", "Today", 1],
          ["Email", "Boiler not working, tenants without heating", "Urgent", 0],
        ]),
        mail: {
          from: "Beispiel Property Mgmt",
          subject: "Boiler not working",
          body: ["Hello, at ", "Musterstraße 12, staircase 2", " the ", "boiler stopped working", " this morning. The tenants have ", "no heating", ". Please send someone as soon as possible."],
        },
        match: matches([
          ["Client", "Beispiel Property Mgmt", "Found as no. 3107"],
          ["Address", "Musterstraße 12, staircase 2", "Belongs to this client"],
          ["Job", "Check boiler", "No open order for this"],
          ["Urgency", "High", "Suggested, no heating"],
          ["On-site contact", "Missing", "Please add"],
        ]),
        legacy: {
          title: "Order management",
          columns: ["No.", "Client", "Job", "Status"],
          rows: [
            ["1987", "Muster KG", "Heating service", "Open"],
            ["1992", "Beispiel GmbH", "Replace boiler", "Planned"],
            ["2003", "Café Muster", "Clean drain", "Open"],
            ["2036", "Muster Immobilien", "Boiler service", "Planned"],
          ],
          dialog: "New service order",
          fields: pairs([["Client no.", "3107"], ["Address", "Musterstraße 12, staircase 2"], ["Job", "Check boiler"], ["Priority", "High"], ["Contact", "open"]]),
          newRow: ["2041", "Beispiel Prop. Mgmt", "Check boiler"],
        },
        review: checks([
          ["Beispiel Property Mgmt", "Client 3107"],
          ["Musterstraße 12, staircase 2", "Musterstraße 12, staircase 2"],
          ["boiler stopped working", "Check boiler"],
          ["no heating", "High priority"],
          ["No contact given", "Contact open"],
        ]),
      },
      {
        trade: "Transport",
        bar: "#2f5d50",
        inbox: inbox([
          ["Email", "Price request for next month", "This week", 2],
          ["Customer portal", "Delivery note for order 1992 is missing", "Today", 1],
          ["PDF", "Freight order, loading tomorrow morning", "Urgent", 0],
        ]),
        mail: {
          from: "Muster Logistik GmbH",
          subject: "Freight order",
          body: ["Please collect ", "12 Euro pallets, 6,400 kg", " and take them from ", "Wels to Passau", ". The cargo is ready ", "tomorrow at 7:30", ". Please confirm."],
        },
        match: matches([
          ["Client", "Muster Logistik GmbH", "Found as no. 4120"],
          ["Route", "Wels to Passau", "Both places found"],
          ["Cargo", "12 Euro pallets, 6,400 kg", "Details are complete"],
          ["Loading", "Tomorrow, 7:30", "Urgent, already tomorrow"],
          ["Loading reference", "Missing", "Please add"],
        ]),
        legacy: {
          title: "Dispatch",
          columns: ["No.", "Client", "Route", "Status"],
          rows: [
            ["1987", "Muster KG", "Linz, Graz", "Planned"],
            ["1992", "Beispiel GmbH", "Vienna, Brno", "On the way"],
            ["2003", "Muster Handel", "Wels, Salzburg", "Open"],
            ["2036", "Beispiel Bau", "Steyr, Vienna", "Planned"],
          ],
          dialog: "New transport order",
          fields: pairs([["Client no.", "4120"], ["Route", "Wels to Passau"], ["Cargo", "12 EPAL, 6,400 kg"], ["Loading", "Tomorrow, 7:30"], ["Reference", "open"]]),
          newRow: ["2041", "Muster Logistik", "Wels, Passau"],
        },
        review: checks([
          ["Muster Logistik GmbH", "Client 4120"],
          ["Wels to Passau", "Wels to Passau"],
          ["12 Euro pallets, 6,400 kg", "12 EPAL, 6,400 kg"],
          ["tomorrow at 7:30", "Tomorrow, 7:30"],
          ["No reference given", "Reference open"],
        ]),
      },
      {
        trade: "Waste",
        bar: "#6b5230",
        inbox: inbox([
          ["Email", "Question about the last invoice", "This week", 2],
          ["Phone note", "Move the collection at the depot", "Today", 1],
          ["Web form", "Skip ordered for tomorrow", "Urgent", 0],
        ]),
        mail: {
          from: "Beispiel Bau GmbH",
          subject: "Skip order",
          body: ["We need it ", "tomorrow", ": one ", "7 m³ skip for clean rubble", " at the site at ", "Beispielgasse 4", ". Please leave it in front of the gate."],
        },
        match: matches([
          ["Client", "Beispiel Bau GmbH", "Found as no. 2218"],
          ["Site", "Beispielgasse 4", "New site, will be added"],
          ["Container", "Skip, 7 m³, rubble", "Size and material found"],
          ["Delivery", "Tomorrow", "Urgent, already tomorrow"],
          ["Collection date", "Missing", "Please add"],
        ]),
        legacy: {
          title: "Container service",
          columns: ["No.", "Client", "Container", "Status"],
          rows: [
            ["1987", "Muster KG", "Container 10 m³", "On site"],
            ["1992", "Gemeinde Muster", "Skip 5 m³", "Collect"],
            ["2003", "Muster Bau", "Skip 7 m³", "Planned"],
            ["2036", "Café Muster", "Container 1 m³", "Open"],
          ],
          dialog: "New delivery order",
          fields: pairs([["Client no.", "2218"], ["Site", "Beispielgasse 4"], ["Container", "Skip 7 m³, rubble"], ["Delivery", "Tomorrow"], ["Collection", "open"]]),
          newRow: ["2041", "Beispiel Bau", "Skip 7 m³"],
        },
        review: checks([
          ["Beispiel Bau GmbH", "Client 2218"],
          ["Beispielgasse 4", "Beispielgasse 4"],
          ["7 m³, clean rubble", "Skip 7 m³, rubble"],
          ["tomorrow", "Delivery tomorrow"],
          ["No collection given", "Collection open"],
        ]),
      },
      {
        trade: "Joinery",
        bar: "#5a4a7d",
        inbox: inbox([
          ["Email", "Catalogue for new fittings", "This week", 2],
          ["Supplier email", "Oak panels will arrive later", "Today", 1],
          ["Customer email", "Quote A-100 accepted", "Urgent", 0],
        ]),
        mail: {
          from: "Muster family",
          subject: "Quote accepted",
          body: ["We accept your ", "quote A-100", ". Please make all ", "four doors in oiled oak", ". You can take the measurements ", "on Monday", ". We look forward to it."],
        },
        match: matches([
          ["Client", "Muster family", "Found as no. 1054"],
          ["Quote", "A-100", "Found, still open"],
          ["Items", "4 doors, oiled oak", "Same as in the quote"],
          ["Measurement", "Monday", "Soon, so near the top"],
          ["Delivery date", "Missing", "Please add"],
        ]),
        legacy: {
          title: "Workshop planning",
          columns: ["No.", "Client", "Project", "Status"],
          rows: [
            ["1987", "Muster KG", "Reception desk", "In progress"],
            ["1992", "Beispiel GmbH", "Shelf wall", "Planned"],
            ["2003", "Café Muster", "Counter", "Fitting"],
            ["2036", "Beispiel family", "Walnut kitchen", "Measuring"],
          ],
          dialog: "New project",
          fields: pairs([["Client no.", "1054"], ["Quote", "A-100"], ["Items", "4 doors, oiled oak"], ["Measuring", "Monday"], ["Delivery", "open"]]),
          newRow: ["2041", "Muster family", "4 oak doors"],
        },
        review: checks([
          ["Muster family", "Client 1054"],
          ["quote A-100", "Quote A-100"],
          ["four doors in oiled oak", "4 doors, oiled oak"],
          ["on Monday", "Measuring Monday"],
          ["No delivery date given", "Delivery open"],
        ]),
      },
    ],
  },
};
