// What the three app windows on home show, in both languages: one station in
// an assembly shop, and in it fitting the cover of an engine — filmed
// once, split into steps, followed at the workplace. Station and steps are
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
    order: "Motormontage",
    process: "Deckel montieren",
    steps: [
      { name: "Zahnräder prüfen", from: 0 },
      { name: "Dichtung auflegen", from: 21 },
      { name: "Deckel aufsetzen", from: 52 },
      { name: "Deckel festklopfen", from: 84 },
      { name: "Schrauben einsetzen", from: 109 },
    ],
    length: 134,
    record: {
      button: "Video aufnehmen",
      tiles: ["Zahnräder einsetzen", "Dichtung wechseln", "Kabel anschließen", "Motor prüfen"],
      draft: "5 Schritte",
      watching: "Raban sieht sich das Video an …",
    },
    check: { checked: "Geprüft" },
  },
  en: {
    menu: { search: "Search", orders: "Stations", person: "Johannes Koch", firm: "Raban" },
    order: "Engine assembly",
    process: "Fitting the cover",
    steps: [
      { name: "Check the gears", from: 0 },
      { name: "Lay on the gasket", from: 21 },
      { name: "Put on the cover", from: 52 },
      { name: "Tap it down", from: 84 },
      { name: "Insert the bolts", from: 109 },
    ],
    length: 134,
    record: {
      button: "Record video",
      tiles: ["Inserting the gears", "Changing the gasket", "Connecting the cable", "Checking the engine"],
      draft: "5 steps",
      watching: "Raban is watching the video …",
    },
    check: { checked: "Checked" },
  },
};
