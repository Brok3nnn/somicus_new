import type { Locale } from "@/lib/site";

/** Rows for people or vehicles. Jobs are [start hour, length in hours, text]. */
export interface Plan {
  title: string;
  from: number;
  to: number;
  rows: { name: string; jobs: [number, number, string][] }[];
  /** Where Somicus puts the new order */
  slot: { row: number; start: number; length: number; text: string };
}

interface ProgramBase {
  title: string;
  form: string;
  /** Always five */
  fields: { label: string; value: string }[];
}

interface OrderList {
  columns: string[];
  rows: string[][];
  newRow: string[];
}

/** Five invented programs, each built like the software that is typical for its trade. */
export interface ServiceProgram extends ProgramBase, OrderList {
  kind: "service";
  tabs: string[];
  actions: string[];
  plan: Plan;
}

export interface BoardProgram extends ProgramBase, OrderList {
  kind: "board";
  tools: string[];
  listTitle: string;
  plan: Plan;
}

export interface YardProgram extends ProgramBase, OrderList {
  kind: "yard";
  tools: string[];
  badge: string;
  stockColumns: string[];
  /** Container, total, free */
  stock: [string, string, string][];
  /** Index of the container that gets reserved */
  reserved: number;
}

export interface PropertyProgram extends ProgramBase, OrderList {
  kind: "property";
  tools: string[];
  treeTitle: string;
  houses: { name: string; units: [string, string][] }[];
  /** House and unit of the message */
  found: [number, number];
  lettersTitle: string;
  letters: [string, string][];
}

export interface WorkshopProgram extends ProgramBase {
  kind: "workshop";
  tabs: string[];
  ribbon: string[];
  nav: string[];
  /** Lines are [type, number, text, dot colour] */
  groups: { name: string; lines: [string, string, string, string][] }[];
  newLine: [string, string];
  partsColumns: string[];
  parts: string[][];
}

export interface DemoExample {
  trade: string;
  /** Caption while Somicus works in this program */
  enter: string;
  inbox: { source: string; text: string; urgency: string; rank: number }[];
  /** Plain and marked parts take turns, starting with a plain one. */
  mail: { from: string; subject: string; body: string[] };
  match: { label: string; value: string; note: string; open?: boolean }[];
  program: ServiceProgram | BoardProgram | YardProgram | WorkshopProgram | PropertyProgram;
  /** How this program calls the new record, if not an order */
  record?: string;
  review: { source: string; entry: string; open?: boolean }[];
}

export interface DemoCopy {
  aria: string;
  pick: string;
  steps: { label: string; caption: string }[];
  inboxTitle: string;
  matchTitle: string;
  save: string;
  /** The new record in the shared texts */
  record: string;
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
    save: "Speichern",
    record: "Auftrag 2041",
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
        enter: "Somicus legt den Serviceauftrag an und schlägt den nächsten freien Monteur vor.",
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
          ["Termin", "Heute, 14 Uhr", "Monteur 2 ist da frei"],
          ["Kontakt vor Ort", "Fehlt", "Bitte ergänzen"],
        ]),
        program: {
          kind: "service",
          title: "Auftragsverwaltung",
          tabs: ["Angebote", "Serviceaufträge", "Rechnungen"],
          actions: ["Neuer Auftrag", "Auftrag öffnen", "Auftrag kopieren", "Termin ändern", "Kunde öffnen"],
          columns: ["Nr.", "Kunde", "Tätigkeit", "Status"],
          rows: [
            ["1987", "Muster KG", "Wartung Heizung", "Offen"],
            ["1992", "Beispiel GmbH", "Boiler tauschen", "Geplant"],
            ["2003", "Café Muster", "Abfluss reinigen", "Offen"],
            ["2036", "Muster Immobilien", "Wartung Therme", "Geplant"],
          ],
          newRow: ["2041", "Hausverw. Beispiel", "Therme prüfen"],
          form: "Neuer Serviceauftrag",
          fields: pairs([["Kunde", "3107"], ["Adresse", "Musterstraße 12, Stiege 2"], ["Tätigkeit", "Therme prüfen"], ["Termin", "Heute 14 Uhr, Monteur 2"], ["Kontakt", "offen"]]),
          plan: {
            title: "Heute",
            from: 8,
            to: 18,
            rows: [
              { name: "Monteur 1", jobs: [[8, 4, "Bad montieren"], [13, 4, "Bad montieren, Teil 2"]] },
              { name: "Monteur 2", jobs: [[8, 2, "Wartung"], [10.5, 3, "Boiler tauschen"]] },
              { name: "Monteur 3", jobs: [[9, 7.5, "Fußbodenheizung"]] },
            ],
            slot: { row: 1, start: 14, length: 2.5, text: "Therme prüfen" },
          },
        },
        review: checks([
          ["Hausverwaltung Beispiel", "Kunde 3107"],
          ["Musterstraße 12, Stiege 2", "Musterstraße 12, Stiege 2"],
          ["Therme ausgefallen", "Therme prüfen"],
          ["keine Heizung", "Heute 14 Uhr, Monteur 2"],
          ["Kein Kontakt genannt", "Kontakt offen"],
        ]),
      },
      {
        trade: "Hausverwaltung",
        enter: "Somicus legt den Vorgang an und bereitet Auftrag und Antwort vor.",
        record: "Vorgang 2041",
        inbox: inbox([
          ["E‑Mail", "Frage zur Betriebskostenabrechnung", "Diese Woche", 2],
          ["Telefonnotiz", "Neuer Schlüssel für Top 3", "Heute", 1],
          ["E‑Mail", "Wasser tropft von der Decke", "Dringend", 0],
        ]),
        mail: {
          from: "Anna Muster",
          subject: "Wasserschaden",
          body: ["Ich wohne im ", "Beispielweg 8, Top 7", ". Seit gestern ", "tropft Wasser", " von der ", "Decke im Bad", ". Können Sie bitte jemanden schicken?"],
        },
        match: matches([
          ["Mieterin", "Anna Muster", "Gefunden in Top 7"],
          ["Objekt", "Beispielweg 8", "Gehört zu Ihrem Bestand"],
          ["Schaden", "Wasser im Bad", "Kein offener Vorgang dazu"],
          ["Dringlichkeit", "Hoch", "Vorschlag, weil es noch tropft"],
          ["Foto vom Schaden", "Fehlt", "Rückfrage wird vorbereitet"],
        ]),
        program: {
          kind: "property",
          title: "Hausverwaltung",
          tools: ["Neuer Vorgang", "Stammdaten", "Vorschreibung", "Abrechnung", "Dokumente"],
          treeTitle: "Objekte",
          houses: [
            { name: "Musterplatz 3", units: [] },
            {
              name: "Beispielweg 8",
              units: [
                ["Top 5", "Beispiel"],
                ["Top 6", "Leer"],
                ["Top 7", "Muster"],
                ["Top 8", "Beispiel"],
              ],
            },
            { name: "Mustergasse 21", units: [] },
          ],
          found: [1, 2],
          columns: ["Nr.", "Objekt", "Vorgang", "Status"],
          rows: [
            ["1987", "Musterplatz 3", "Lift steht", "In Arbeit"],
            ["1992", "Mustergasse 21", "Mieterwechsel", "Offen"],
            ["2003", "Beispielweg 8", "Licht im Hof", "Beauftragt"],
          ],
          newRow: ["2041", "Beispielweg 8", "Wasserschaden"],
          form: "Neuer Vorgang",
          fields: pairs([["Objekt", "Beispielweg 8, Top 7"], ["Mieterin", "Anna Muster"], ["Schaden", "Wasser im Bad"], ["Priorität", "Hoch"], ["Foto", "offen"]]),
          lettersTitle: "Schreiben zum Vorgang",
          letters: [
            ["Installateur", "Auftrag: Wasserschaden prüfen"],
            ["Anna Muster", "Antwort mit Bitte um ein Foto"],
          ],
        },
        review: checks([
          ["Anna Muster", "Mieterin, Top 7"],
          ["Beispielweg 8, Top 7", "Beispielweg 8, Top 7"],
          ["tropft Wasser", "Priorität hoch"],
          ["Decke im Bad", "Auftrag an Installateur"],
          ["Kein Foto dabei", "Rückfrage vorbereitet"],
        ]),
      },
      {
        trade: "Transport",
        enter: "Somicus erfasst den Transport und schlägt einen freien LKW vor.",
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
          ["Ladetermin", "Morgen, 7:30 Uhr", "LKW 3 ist da frei"],
          ["Ladereferenz", "Fehlt", "Bitte ergänzen"],
        ]),
        program: {
          kind: "board",
          title: "Disposition",
          tools: ["Neuer Auftrag", "Plantafel", "Fahrzeuge", "Karte", "Abrechnung"],
          listTitle: "Aufträge",
          columns: ["Nr.", "Kunde", "Strecke", "Status"],
          rows: [
            ["1987", "Muster KG", "Linz, Graz", "Geplant"],
            ["1992", "Beispiel GmbH", "Wien, Brünn", "Geplant"],
            ["2003", "Muster Handel", "Wels, Salzburg", "Geplant"],
            ["2036", "Beispiel Bau", "Steyr, Wien", "Offen"],
          ],
          newRow: ["2041", "Muster Logistik", "Wels, Passau"],
          form: "Neuer Transportauftrag",
          fields: pairs([["Kunde", "4120"], ["Strecke", "Wels nach Passau"], ["Ladung", "12 EPAL, 6.400 kg"], ["Laden", "Morgen 7:30, LKW 3"], ["Referenz", "offen"]]),
          plan: {
            title: "Morgen",
            from: 6,
            to: 18,
            rows: [
              { name: "LKW 1", jobs: [[6.5, 7, "Linz, Graz"], [14, 3.5, "Rückladung"]] },
              { name: "LKW 2", jobs: [[7, 5.5, "Wien, Brünn"]] },
              { name: "LKW 3", jobs: [[13, 4, "Wels, Salzburg"]] },
              { name: "LKW 4", jobs: [[6, 11, "Werkstatt"]] },
            ],
            slot: { row: 2, start: 7.5, length: 4, text: "Wels, Passau" },
          },
        },
        review: checks([
          ["Muster Logistik GmbH", "Kunde 4120"],
          ["Wels nach Passau", "Wels nach Passau"],
          ["12 Europaletten, 6.400 kg", "12 EPAL, 6.400 kg"],
          ["morgen um 7:30 Uhr", "Morgen 7:30, LKW 3"],
          ["Keine Referenz genannt", "Referenz offen"],
        ]),
      },
      {
        trade: "Entsorgung",
        enter: "Somicus erfasst die Lieferung und reserviert eine freie Mulde im Bestand.",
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
          ["Behälter", "Mulde, 7 m³, Bauschutt", "3 davon sind frei"],
          ["Lieferung", "Morgen", "Dringend, weil schon morgen"],
          ["Abholtermin", "Fehlt", "Bitte ergänzen"],
        ]),
        program: {
          kind: "yard",
          title: "Containerdienst",
          tools: ["Neu", "Speichern", "Abbruch", "Zurück", "Nächster", "Erledigt"],
          badge: "Stellen",
          stockColumns: ["Behälter", "Gesamt", "Frei"],
          stock: [
            ["Mulde 5 m³", "14", "6"],
            ["Mulde 7 m³", "18", "3"],
            ["Mulde 10 m³", "9", "2"],
            ["Container 20 m³", "6", "1"],
            ["Container 36 m³", "4", "0"],
            ["Presse 20 m³", "3", "1"],
            ["Tonne 1.100 l", "40", "17"],
          ],
          reserved: 1,
          columns: ["Nr.", "Kunde", "Behälter", "Status"],
          rows: [
            ["1987", "Muster KG", "Mulde 10 m³", "Aufgestellt"],
            ["1992", "Gemeinde Muster", "Mulde 5 m³", "Abholen"],
            ["2003", "Muster Bau", "Mulde 7 m³", "Aufgestellt"],
            ["2036", "Café Muster", "Tonne 1.100 l", "Tauschen"],
          ],
          newRow: ["2041", "Beispiel Bau", "Mulde 7 m³"],
          form: "Auftrag 2041",
          fields: pairs([["Kunde", "2218"], ["Baustelle", "Beispielgasse 4"], ["Behälter", "Mulde 7 m³, Bauschutt"], ["Lieferung", "Morgen"], ["Abholung", "offen"]]),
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
        enter: "Somicus macht aus dem Angebot einen Auftrag mit Stückliste.",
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
          ["Liefertermin", "Fehlt", "Eiche kommt später, bitte festlegen"],
        ]),
        program: {
          kind: "workshop",
          title: "Werkstattplanung",
          tabs: ["Start", "Ansicht", "Extras"],
          ribbon: ["Auftrag aus Angebot", "Speichern", "Kopieren", "Bestellen", "Löschen"],
          nav: ["Projekte", "Kunden", "Material", "Zeiten"],
          groups: [
            { name: "Familie Muster, Innentüren", lines: [["Angebot", "A-100", "4 Türen Eiche", "#3b78c4"]] },
            { name: "Café Muster, Theke", lines: [["Auftrag", "2003", "Theke Nuss", "#3a9d5d"], ["Fertigung", "2003-1", "Korpus", "#e8b400"]] },
            { name: "Muster KG, Empfang", lines: [["Auftrag", "1987", "Empfangspult", "#3a9d5d"], ["Rechnung", "1987-9", "Teilrechnung", "#c9c9c9"]] },
          ],
          newLine: ["Auftrag", "2041"],
          form: "Auftrag 2041",
          fields: pairs([["Kunde", "1054"], ["Angebot", "A-100"], ["Position", "4 Türen, Eiche"], ["Aufmaß", "Montag"], ["Lieferung", "offen"]]),
          partsColumns: ["Stückliste", "Stk.", "Material"],
          parts: [["Türblatt", "4", "Eiche geölt"], ["Türstock", "4", "Eiche"], ["Türband", "8", "Edelstahl"], ["Drücker", "4", "Beschlag"]],
        },
        review: checks([
          ["Familie Muster", "Kunde 1054"],
          ["Angebot A-100", "Angebot A-100"],
          ["vier Türen in Eiche geölt", "4 Türen mit Stückliste"],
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
    save: "Save",
    record: "Order 2041",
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
        enter: "Somicus creates the service order and suggests the next free technician.",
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
          ["Date", "Today, 14:00", "Technician 2 is free then"],
          ["On-site contact", "Missing", "Please add"],
        ]),
        program: {
          kind: "service",
          title: "Order management",
          tabs: ["Quotes", "Service orders", "Invoices"],
          actions: ["New order", "Open order", "Copy order", "Change date", "Open client"],
          columns: ["No.", "Client", "Job", "Status"],
          rows: [
            ["1987", "Muster KG", "Heating service", "Open"],
            ["1992", "Beispiel GmbH", "Replace boiler", "Planned"],
            ["2003", "Café Muster", "Clean drain", "Open"],
            ["2036", "Muster Immobilien", "Boiler service", "Planned"],
          ],
          newRow: ["2041", "Beispiel Prop. Mgmt", "Check boiler"],
          form: "New service order",
          fields: pairs([["Client", "3107"], ["Address", "Musterstraße 12, staircase 2"], ["Job", "Check boiler"], ["Date", "Today 14:00, technician 2"], ["Contact", "open"]]),
          plan: {
            title: "Today",
            from: 8,
            to: 18,
            rows: [
              { name: "Techn. 1", jobs: [[8, 4, "Fit bathroom"], [13, 4, "Fit bathroom, part 2"]] },
              { name: "Techn. 2", jobs: [[8, 2, "Service"], [10.5, 3, "Replace boiler"]] },
              { name: "Techn. 3", jobs: [[9, 7.5, "Underfloor heating"]] },
            ],
            slot: { row: 1, start: 14, length: 2.5, text: "Check boiler" },
          },
        },
        review: checks([
          ["Beispiel Property Mgmt", "Client 3107"],
          ["Musterstraße 12, staircase 2", "Musterstraße 12, staircase 2"],
          ["boiler stopped working", "Check boiler"],
          ["no heating", "Today 14:00, technician 2"],
          ["No contact given", "Contact open"],
        ]),
      },
      {
        trade: "Property",
        enter: "Somicus creates the case and prepares the work order and the reply.",
        record: "Case 2041",
        inbox: inbox([
          ["Email", "Question about the service charges", "This week", 2],
          ["Phone note", "New key for unit 3", "Today", 1],
          ["Email", "Water is dripping from the ceiling", "Urgent", 0],
        ]),
        mail: {
          from: "Anna Muster",
          subject: "Water damage",
          body: ["I live at ", "Beispielweg 8, unit 7", ". Since yesterday, ", "water is dripping", " from the ", "bathroom ceiling", ". Can you please send someone?"],
        },
        match: matches([
          ["Tenant", "Anna Muster", "Found in unit 7"],
          ["Building", "Beispielweg 8", "One of your buildings"],
          ["Damage", "Water in the bathroom", "No open case for this"],
          ["Urgency", "High", "Suggested, still dripping"],
          ["Photo of the damage", "Missing", "A question is prepared"],
        ]),
        program: {
          kind: "property",
          title: "Property management",
          tools: ["New case", "Records", "Rent", "Accounts", "Documents"],
          treeTitle: "Buildings",
          houses: [
            { name: "Musterplatz 3", units: [] },
            {
              name: "Beispielweg 8",
              units: [
                ["Unit 5", "Beispiel"],
                ["Unit 6", "Empty"],
                ["Unit 7", "Muster"],
                ["Unit 8", "Beispiel"],
              ],
            },
            { name: "Mustergasse 21", units: [] },
          ],
          found: [1, 2],
          columns: ["No.", "Building", "Case", "Status"],
          rows: [
            ["1987", "Musterplatz 3", "Lift not working", "In progress"],
            ["1992", "Mustergasse 21", "Change of tenant", "Open"],
            ["2003", "Beispielweg 8", "Yard light", "Ordered"],
          ],
          newRow: ["2041", "Beispielweg 8", "Water damage"],
          form: "New case",
          fields: pairs([["Building", "Beispielweg 8, unit 7"], ["Tenant", "Anna Muster"], ["Damage", "Water in bathroom"], ["Priority", "High"], ["Photo", "open"]]),
          lettersTitle: "Letters for the case",
          letters: [
            ["Plumber", "Work order: check water damage"],
            ["Anna Muster", "Reply asking for a photo"],
          ],
        },
        review: checks([
          ["Anna Muster", "Tenant, unit 7"],
          ["Beispielweg 8, unit 7", "Beispielweg 8, unit 7"],
          ["water is dripping", "High priority"],
          ["bathroom ceiling", "Work order for plumber"],
          ["No photo included", "Question prepared"],
        ]),
      },
      {
        trade: "Transport",
        enter: "Somicus enters the transport and suggests a free truck.",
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
          ["Loading", "Tomorrow, 7:30", "Truck 3 is free then"],
          ["Loading reference", "Missing", "Please add"],
        ]),
        program: {
          kind: "board",
          title: "Dispatch",
          tools: ["New order", "Board", "Vehicles", "Map", "Billing"],
          listTitle: "Orders",
          columns: ["No.", "Client", "Route", "Status"],
          rows: [
            ["1987", "Muster KG", "Linz, Graz", "Planned"],
            ["1992", "Beispiel GmbH", "Vienna, Brno", "Planned"],
            ["2003", "Muster Handel", "Wels, Salzburg", "Planned"],
            ["2036", "Beispiel Bau", "Steyr, Vienna", "Open"],
          ],
          newRow: ["2041", "Muster Logistik", "Wels, Passau"],
          form: "New transport order",
          fields: pairs([["Client", "4120"], ["Route", "Wels to Passau"], ["Cargo", "12 EPAL, 6,400 kg"], ["Loading", "Tomorrow 7:30, truck 3"], ["Reference", "open"]]),
          plan: {
            title: "Tomorrow",
            from: 6,
            to: 18,
            rows: [
              { name: "Truck 1", jobs: [[6.5, 7, "Linz, Graz"], [14, 3.5, "Return load"]] },
              { name: "Truck 2", jobs: [[7, 5.5, "Vienna, Brno"]] },
              { name: "Truck 3", jobs: [[13, 4, "Wels, Salzburg"]] },
              { name: "Truck 4", jobs: [[6, 11, "In the workshop"]] },
            ],
            slot: { row: 2, start: 7.5, length: 4, text: "Wels, Passau" },
          },
        },
        review: checks([
          ["Muster Logistik GmbH", "Client 4120"],
          ["Wels to Passau", "Wels to Passau"],
          ["12 Euro pallets, 6,400 kg", "12 EPAL, 6,400 kg"],
          ["tomorrow at 7:30", "Tomorrow 7:30, truck 3"],
          ["No reference given", "Reference open"],
        ]),
      },
      {
        trade: "Waste",
        enter: "Somicus enters the delivery and reserves a free skip from the stock.",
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
          ["Container", "Skip, 7 m³, rubble", "3 of them are free"],
          ["Delivery", "Tomorrow", "Urgent, already tomorrow"],
          ["Collection date", "Missing", "Please add"],
        ]),
        program: {
          kind: "yard",
          title: "Container service",
          tools: ["New", "Save", "Cancel", "Back", "Next", "Done"],
          badge: "Deliver",
          stockColumns: ["Container", "Total", "Free"],
          stock: [
            ["Skip 5 m³", "14", "6"],
            ["Skip 7 m³", "18", "3"],
            ["Skip 10 m³", "9", "2"],
            ["Container 20 m³", "6", "1"],
            ["Container 36 m³", "4", "0"],
            ["Compactor 20 m³", "3", "1"],
            ["Bin 1,100 l", "40", "17"],
          ],
          reserved: 1,
          columns: ["No.", "Client", "Container", "Status"],
          rows: [
            ["1987", "Muster KG", "Skip 10 m³", "On site"],
            ["1992", "Gemeinde Muster", "Skip 5 m³", "Collect"],
            ["2003", "Muster Bau", "Skip 7 m³", "On site"],
            ["2036", "Café Muster", "Bin 1,100 l", "Swap"],
          ],
          newRow: ["2041", "Beispiel Bau", "Skip 7 m³"],
          form: "Order 2041",
          fields: pairs([["Client", "2218"], ["Site", "Beispielgasse 4"], ["Container", "Skip 7 m³, rubble"], ["Delivery", "Tomorrow"], ["Collection", "open"]]),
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
        enter: "Somicus turns the quote into an order with a parts list.",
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
          ["Delivery date", "Missing", "Oak arrives later, please set"],
        ]),
        program: {
          kind: "workshop",
          title: "Workshop planning",
          tabs: ["Home", "View", "Tools"],
          ribbon: ["Order from quote", "Save", "Copy", "Purchase", "Delete"],
          nav: ["Projects", "Clients", "Material", "Hours"],
          groups: [
            { name: "Muster family, doors", lines: [["Quote", "A-100", "4 oak doors", "#3b78c4"]] },
            { name: "Café Muster, counter", lines: [["Order", "2003", "Walnut counter", "#3a9d5d"], ["Production", "2003-1", "Cabinet", "#e8b400"]] },
            { name: "Muster KG, reception", lines: [["Order", "1987", "Reception desk", "#3a9d5d"], ["Invoice", "1987-9", "Part invoice", "#c9c9c9"]] },
          ],
          newLine: ["Order", "2041"],
          form: "Order 2041",
          fields: pairs([["Client", "1054"], ["Quote", "A-100"], ["Item", "4 doors, oak"], ["Measure", "Monday"], ["Delivery", "open"]]),
          partsColumns: ["Parts list", "Qty", "Material"],
          parts: [["Door leaf", "4", "Oiled oak"], ["Door frame", "4", "Oak"], ["Hinge", "8", "Steel"], ["Handle", "4", "Fitting"]],
        },
        review: checks([
          ["Muster family", "Client 1054"],
          ["quote A-100", "Quote A-100"],
          ["four doors in oiled oak", "4 doors with parts list"],
          ["on Monday", "Measuring Monday"],
          ["No delivery date given", "Delivery open"],
        ]),
      },
    ],
  },
};
