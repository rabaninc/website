// The link preview (iMessage, WhatsApp, Slack, LinkedIn): Johannes' line as the
// title (2026-09-30), the hero's deck as the description (since 2026-12-08 the video's), and a brand card
// drawn by werkzeuge/vorschau/ as the image. Every page shares it, /about
// included. The language follows the visitor's like the pages do, so a phone
// set to English gets the English card; a crawler that sends no language gets
// German. The same title and description head every page's Markdown for
// agents (app/md/pages.ts).
export const PREVIEW = {
  de: {
    title: "Raban - Wissen was bleibt",
    description:
      "Ein Erfahrener filmt eine Aufgabe einmal und erklärt sie dabei. Raban teilt das Video in Schritte, und alle anderen folgen ihnen an der Maschine.",
    alt: "Raban. Behält Wissen wenn Leute gehen.",
    ogLocale: "de_DE",
  },
  en: {
    title: "Raban - Knowing what stays",
    description:
      "An expert films a task once and explains it along the way. Raban splits the video into steps, and everyone else follows them at the machine.",
    alt: "Raban. Keeps knowledge when people leave.",
    ogLocale: "en_US",
  },
} as const;
