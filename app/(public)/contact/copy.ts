import type { Locale } from "@/utils/locale";
import { blocks, link } from "@/utils/markdown";

// The words of /contact in both languages: page.tsx sets them, markdown()
// below writes them for agents (utils/markdown.ts).
export const T = {
  de: {
    label: "Kontakt",
    display: "Schreiben Sie uns.",
    pilotLabel: "Pilotbetriebe",
    pilot: "Wir starten aktuell mit drei Pilotbetrieben aus der Fertigung in Baden-Württemberg. Für weitere Fertigungsbetriebe haben wir noch offene Pilotplätze. Wenn Sie das Wissen an Ihren Maschinen sichern wollen, schreiben Sie uns.",
  },
  en: {
    label: "Contact",
    display: "Write to us.",
    pilotLabel: "Pilot companies",
    pilot: "We are currently starting with three manufacturing pilot companies in Baden-Württemberg. We still have open pilot spots for more manufacturers. If you want to secure the knowledge at your machines, write to us.",
  },
} as const;

const ADDRESS = "humans@raban.ai";

/** /contact in Markdown: the label as the title, the line, the address as
 *  a mail link, and the pilot call under its label. */
export function markdown(locale: Locale): string {
  const t = T[locale];
  return blocks(
    `# ${t.label}`,
    `**${t.display}**`,
    link(ADDRESS, `mailto:${ADDRESS}`),
    `## ${t.pilotLabel}`,
    t.pilot,
  );
}
