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
      "Raban hat die Antwort: Ein Erfahrener filmt die Aufgabe einmal, Raban teilt das Video in Schritte, und wer sie nächstes Mal macht, folgt ihnen an der Maschine.",
    alt: "Raban. Wie haben wir das letztes Mal gemacht?",
    ogLocale: "de_DE",
  },
  en: {
    title: "Raban - Knowing what stays",
    description:
      "Raban keeps the answer: an expert films the task once, Raban splits the video into steps, and whoever does it next follows them at the machine.",
    alt: "Raban. How did we do this last time?",
    ogLocale: "en_US",
  },
} as const;
