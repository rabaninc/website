// The link preview (iMessage, WhatsApp, Slack, LinkedIn): Johannes' line as the
// title (2026-09-30), the hero's deck as the description (since 2026-12-08 the video's), and a brand card
// drawn by werkzeuge/vorschau/ as the image. Every page shares it, /about
// included. The language is the page's own (utils/locale-server.ts): programs that
// fetch the card get German. The description heads the Markdown for agents too
// (app/md/pages.ts). `search` is the home page's title in the tab and
// in search results: it says what Raban is in the words people look for
// (2026-12-23), while a shared link keeps Johannes' line.
export const PREVIEW = {
  de: {
    title: "Raban - Wissen was bleibt",
    search: "Raban - Arbeitsanweisungen aus Videos für die Fertigung",
    description:
      "Raban macht aus einem Video eine Arbeitsanweisung in Schritten. Ein erfahrener Kollege zeigt die Aufgabe einmal, jeder andere macht sie am Arbeitsplatz nach.",
    alt: "Raban. Einmal zeigen. Jeder kann es nachmachen.",
    ogLocale: "de_DE",
  },
  en: {
    title: "Raban - Knowing what stays",
    search: "Raban - Work instructions from video for manufacturing",
    description:
      "Raban turns a video into a step-by-step work instruction. An experienced colleague shows the task once, anyone else follows it at the workplace.",
    alt: "Raban. Show it once. Anyone can follow.",
    ogLocale: "en_US",
  },
} as const;
