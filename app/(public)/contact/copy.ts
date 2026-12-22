import type { Locale } from "@/utils/locale";
import { blocks, link } from "@/utils/markdown";

// The words of /contact in both languages: page.tsx sets them, markdown()
// below writes them for agents (utils/markdown.ts).
export const T = {
  de: {
    label: "Kontakt",
    display: "Schreiben Sie uns.",
    nextLabel: "Was dann passiert",
    next: "Schreiben Sie kurz, was Ihr Betrieb fertigt und wo es hakt. Wir melden uns bei Ihnen und finden gemeinsam heraus, ob Raban passt.",
  },
  en: {
    label: "Contact",
    display: "Write to us.",
    nextLabel: "What happens next",
    next: "Tell us briefly what your company makes and where things get stuck. We will get back to you and find out together whether Raban fits.",
  },
} as const;

const ADDRESS = "humans@raban.ai";

/** /contact in Markdown: the label as the title, the line, the address as
 *  a mail link, and what happens next under its label. */
export function markdown(locale: Locale): string {
  const t = T[locale];
  return blocks(
    `# ${t.label}`,
    `**${t.display}**`,
    link(ADDRESS, `mailto:${ADDRESS}`),
    `## ${t.nextLabel}`,
    t.next,
  );
}
