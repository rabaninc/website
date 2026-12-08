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
  /** The job every window is in, and the process filmed in it. */
  order: string;
  process: string;
  /** The process's steps: name, where it starts in the video (seconds), and
   *  what it says at the machine. */
  steps: { name: string; from: number; says: string }[];
  /** How long the video is, in seconds. */
  length: number;
  record: {
    button: string;
    /** The processes already in the job: name and length. */
    tiles: { name: string; length: string }[];
    checked: string;
    draft: string;
    watching: string;
  };
  check: {
    checked: string;
    cancel: string;
    save: string;
    add: string;
    doing: string;
  };
  follow: {
    next: string;
    note: string;
  };
};

export const WINDOWS: Record<"de" | "en", WindowCopy> = {
  de: {
    menu: { search: "Suchen", orders: "Aufträge", person: "Johannes Koch", firm: "Raban" },
    order: "Faltschachtel Tee 20 Beutel",
    process: "Stanzform am Flachbettstanzer wechseln",
    steps: [
      { name: "Maschine stoppen und sichern", from: 0, says: "Hauptschalter auf Aus und das eigene Schloss einhängen." },
      { name: "Alte Stanzform lösen", from: 21, says: "Die vier Spanner von hinten nach vorn lösen, die Form auf den Wagen ziehen." },
      { name: "Neue Stanzform einsetzen", from: 52, says: "Bis an den Anschlag schieben, dann von vorn nach hinten spannen." },
      { name: "Zurichtung prüfen", from: 84, says: "Zurichtebogen auflegen und an den Marken ausrichten." },
      { name: "Probebogen stanzen", from: 109, says: "Einen Bogen stanzen und die Rillung gegen das Muster halten." },
    ],
    length: 134,
    record: {
      button: "Video aufnehmen",
      tiles: [
        { name: "Leimwerk am Kleber reinigen", length: "3:40" },
        { name: "Bogenanlage einstellen", length: "1:52" },
      ],
      checked: "Geprüft",
      draft: "Entwurf · 5 Schritte",
      watching: "Raban sieht sich das Video an …",
    },
    check: { checked: "Geprüft", cancel: "Abbrechen", save: "Speichern", add: "Schritt", doing: "Erledigen" },
    follow: { next: "Fertig, weiter", note: "Achtung: Erst spannen, wenn die Form am Anschlag liegt." },
  },
  en: {
    menu: { search: "Search", orders: "Jobs", person: "Johannes Koch", firm: "Raban" },
    order: "Folding carton, tea, 20 bags",
    process: "Changing the die on the flatbed die cutter",
    steps: [
      { name: "Stop and lock out the machine", from: 0, says: "Main switch to off and hang your own lock on it." },
      { name: "Release the old die", from: 21, says: "Loosen the four clamps from back to front, pull the die onto the cart." },
      { name: "Insert the new die", from: 52, says: "Push it up to the stop, then clamp from front to back." },
      { name: "Check the make-ready", from: 84, says: "Lay the make-ready sheet on and line it up with the marks." },
      { name: "Cut a test sheet", from: 109, says: "Cut one sheet and hold the creasing against the sample." },
    ],
    length: 134,
    record: {
      button: "Record video",
      tiles: [
        { name: "Cleaning the glue unit", length: "3:40" },
        { name: "Setting the sheet feeder", length: "1:52" },
      ],
      checked: "Checked",
      draft: "Draft · 5 steps",
      watching: "Raban is watching the video …",
    },
    check: { checked: "Checked", cancel: "Cancel", save: "Save", add: "Step", doing: "Do it" },
    follow: { next: "Done, next", note: "Careful: only clamp once the die sits against the stop." },
  },
};
