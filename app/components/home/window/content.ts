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
    menu: { search: "Suchen", orders: "Stationen", person: "Johannes Koch", firm: "Raban" },
    order: "Blechbearbeitung",
    process: "Halteblech aus Aluminium anfertigen",
    steps: [
      { name: "Kontur anreißen", from: 0 },
      { name: "Blech zuschneiden", from: 21 },
      { name: "Ausschnitt sägen", from: 52 },
      { name: "Kante entgraten", from: 84 },
      { name: "Oberfläche schleifen", from: 109 },
    ],
    length: 134,
    record: {
      button: "Video aufnehmen",
      tiles: ["Schleifteller wechseln", "Winkel nacharbeiten", "Tafelschere einstellen", "Sägeband wechseln"],
      draft: "5 Schritte",
      watching: "Raban sieht sich das Video an …",
    },
    check: { checked: "Geprüft" },
  },
  en: {
    menu: { search: "Search", orders: "Stations", person: "Johannes Koch", firm: "Raban" },
    order: "Sheet metal",
    process: "Making an aluminium bracket plate",
    steps: [
      { name: "Scribe the outline", from: 0 },
      { name: "Cut the sheet", from: 21 },
      { name: "Saw the cut-out", from: 52 },
      { name: "Deburr the edge", from: 84 },
      { name: "Grind the surface", from: 109 },
    ],
    length: 134,
    record: {
      button: "Record video",
      tiles: ["Changing the grinding disc", "Reworking the bracket", "Setting the shear", "Changing the saw band"],
      draft: "5 steps",
      watching: "Raban is watching the video …",
    },
    check: { checked: "Checked" },
  },
};
