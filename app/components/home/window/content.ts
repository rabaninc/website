// What the three app windows on home show, in both languages: one job in a
// folding-carton works, and in it the change of a die on the flatbed die
// cutter — filmed once, split into steps, followed at the machine. Job,
// customer and steps are invented; the account is Johannes Koch's in the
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
    menu: { search: "Suchen", orders: "Aufträge", person: "Johannes Koch", firm: "Raban" },
    order: "Faltschachtel Tee 20 Beutel",
    process: "Stanzform am Flachbettstanzer wechseln",
    steps: [
      { name: "Maschine stoppen und sichern", from: 0 },
      { name: "Alte Stanzform lösen", from: 21 },
      { name: "Neue Stanzform einsetzen", from: 52 },
      { name: "Zurichtung prüfen", from: 84 },
      { name: "Probebogen stanzen", from: 109 },
    ],
    length: 134,
    record: {
      button: "Video aufnehmen",
      tiles: ["Leimwerk am Kleber reinigen", "Bogenanlage einstellen"],
      draft: "Entwurf · 5 Schritte",
      watching: "Raban sieht sich das Video an …",
    },
    check: { checked: "Geprüft" },
  },
  en: {
    menu: { search: "Search", orders: "Jobs", person: "Johannes Koch", firm: "Raban" },
    order: "Folding carton, tea, 20 bags",
    process: "Changing the die on the flatbed die cutter",
    steps: [
      { name: "Stop and lock out the machine", from: 0 },
      { name: "Release the old die", from: 21 },
      { name: "Insert the new die", from: 52 },
      { name: "Check the make-ready", from: 84 },
      { name: "Cut a test sheet", from: 109 },
    ],
    length: 134,
    record: {
      button: "Record video",
      tiles: ["Cleaning the glue unit", "Setting the sheet feeder"],
      draft: "Draft · 5 steps",
      watching: "Raban is watching the video …",
    },
    check: { checked: "Checked" },
  },
};
