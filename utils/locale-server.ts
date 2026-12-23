import { cookies, headers } from "next/headers";

import { LOCALE_COOKIE, type Locale } from "./locale";

// Server half of the locale (see utils/locale.ts). The visitor's own choice
// (the cookie the language switch writes) wins. Without one, a visitor from a
// German-speaking country gets German whatever the browser says, because many
// company computers there run in English (Simon, 23.12.2026); from anywhere
// else the browser's language preference decides; and with neither, German.
// The country is Vercel's, read from the request and never stored; locally the
// header is missing. Reading cookies() and headers() makes a page dynamic.
const GERMAN_SPEAKING = new Set(["DE", "AT", "CH", "LI"]);

//
// A program that reads the page itself, a search engine's or an assistant's,
// also gets German: it asks from the USA in English by habit, and would keep
// the English page for a German question. Browsers name themselves with
// Sec-Fetch-Mode, programs do not. The Markdown for agents still follows
// Accept-Language (`agent`), because there someone asks for it on purpose.
export async function getLocale(reader: "browser" | "agent" = "browser"): Promise<Locale> {
  const chosen = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (chosen === "de" || chosen === "en") return chosen;
  const h = await headers();
  if (GERMAN_SPEAKING.has(h.get("x-vercel-ip-country") ?? "")) return "de";
  if (reader === "browser" && !h.has("sec-fetch-mode")) return "de";
  return fromAcceptLanguage(h.get("accept-language"));
}

// Accept-Language is a weighted list ("de-CH, en;q=0.8, fr;q=0.5"). Take the
// highest-weighted entry whose primary tag is one of ours — so a browser set
// to French then English gets English, and one that lists neither gets
// German, the site's home language.
export function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return "de";
  const ranked = header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params
        .map((p) => p.trim())
        .find((p) => p.startsWith("q="));
      const weight = q ? parseFloat(q.slice(2)) : 1;
      return { lang: tag.trim().toLowerCase().split("-")[0], weight: isNaN(weight) ? 0 : weight, i };
    })
    .filter((e) => e.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.i - b.i);
  for (const { lang } of ranked) {
    if (lang === "de" || lang === "en") return lang;
  }
  return "de";
}
