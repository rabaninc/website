// What the three app windows on home show, in both languages: one station in
// a machine shop, and in it setting up the CNC lathe for a new job — filmed
// once, split into steps, followed at the machine. Station and steps are
// invented; the account is Johannes Koch's in the
// firm "Raban", as in the founders' own login.

export type WindowCopy = {
  menu: {
    search: string;
    orders: string;
    person: string;
    firm: string;
  };
  /** The job every window is in, and the Ablauf filmed in it. */
  order: string;
  process: string;
  /** The Ablauf's steps: name and where it starts in the video (seconds). */
  steps: { name: string; from: number }[];
  /** How long the video is, in seconds. */
  length: number;
  record: {
    button: string;
    /** The Abläufe already in the job. */
    tiles: string[];
    draft: string;
    watching: string;
  };
  check: {
    checked: string;
  };
};

export const WINDOWS: Record<"de" | "en", WindowCopy> = {
  de: {
    menu: { search: "Suchen", orders: "Stationen", person: "Johannes Koch", firm: "Raban" },
    order: "CNC-Drehmaschine",
    process: "Neuen Auftrag einrichten",
    steps: [
      { name: "Werte eingeben", from: 0 },
      { name: "Anzeige prüfen", from: 21 },
      { name: "Spannfutter messen", from: 52 },
      { name: "Maschine starten", from: 84 },
      { name: "Erstes Teil drehen", from: 109 },
    ],
    length: 134,
    record: {
      button: "Video aufnehmen",
      tiles: ["Spannbacken wechseln", "Werkzeug vermessen", "Kühlmittel nachfüllen", "Späne entfernen"],
      draft: "5 Schritte",
      watching: "Raban sieht sich das Video an …",
    },
    check: { checked: "Geprüft" },
  },
  en: {
    menu: { search: "Search", orders: "Stations", person: "Johannes Koch", firm: "Raban" },
    order: "CNC lathe",
    process: "Setting up a new job",
    steps: [
      { name: "Enter the values", from: 0 },
      { name: "Check the display", from: 21 },
      { name: "Measure the chuck", from: 52 },
      { name: "Start the machine", from: 84 },
      { name: "Turn the first part", from: 109 },
    ],
    length: 134,
    record: {
      button: "Record video",
      tiles: ["Changing the chuck jaws", "Measuring a tool", "Topping up coolant", "Clearing the chips"],
      draft: "5 steps",
      watching: "Raban is watching the video …",
    },
    check: { checked: "Checked" },
  },
};
