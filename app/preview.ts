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
      "Einmal beim Arbeiten aufnehmen. Raban macht daraus klare Schritte. Jeder Kollege kann sie direkt am Arbeitsplatz nachmachen.",
    alt: "Raban. Einmal zeigen. Jeder kann es nachmachen.",
    ogLocale: "de_DE",
  },
  en: {
    title: "Raban - Knowing what stays",
    description:
      "Record a task once while working. Raban turns it into clear steps. Any colleague can follow them right at the workplace.",
    alt: "Raban. Show it once. Anyone can follow.",
    ogLocale: "en_US",
  },
} as const;
