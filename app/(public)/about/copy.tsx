import bruecke from "@/public/auszeichnung/bruecke.jpg";
import finaltag from "@/public/auszeichnung/finaltag.jpg";
import treppenhaus from "@/public/auszeichnung/treppenhaus.jpg";
import johannes from "@/public/team/johannes.jpg";
import simon from "@/public/team/simon.jpg";
import type { Locale } from "@/utils/locale";
import { blocks, image } from "@/utils/markdown";

// The words of /about: the page's name (the title for agents, app/md; the
// page itself shows it only in the navbar since 2026-10-01), the AI Start
// award with the current Incubator status, Johannes' three photos from
// Heilbronn, and the team section. page.tsx sets them on the page,
// markdown() below writes them for agents (utils/markdown.ts).
export const T = {
  de: { label: "Über uns" },
  en: { label: "About" },
} as const;

// AI Start award (first on the page since 2026-10-06; Johannes picked the map
// over a split-flap board, a seal and a calendar), paired with the current
// Campus Founders Incubator status. The heading says it was one of several
// winners (Johannes, 2026-10-07). The map's words are for the drawing
// (components/pitch/karte.tsx), its alt for whoever can't see it.
export const AWARD = {
  de: {
    title: "Unter den Gewinnerteams.",
    text: "Am 2. September 2026 waren wir eines der Gewinnerteams bei AI Start von Campus Founders.",
    now: "Aktuell im Campus Founders Incubator (Batch 6, Heilbronn)",
    map: {
      place: "Heilbronn",
      finals: "Finale · 02.09.2026",
      win: "Gewinnerteam",
      alt: "Eine Punktkarte von Deutschland; zwei Linien finden Heilbronn, wo am 2. September 2026 das Finale von AI Start war. Daneben: Gewinnerteam.",
    },
  },
  en: {
    title: "Among the winning teams.",
    text: "On 2 September 2026 we were one of the winning teams at Campus Founders' AI Start.",
    now: "Currently in the Campus Founders Incubator (Batch 6, Heilbronn)",
    map: {
      place: "Heilbronn",
      finals: "Finals · 2 Sep 2026",
      win: "Winning team",
      alt: "A dot map of Germany; two lines find Heilbronn, where the AI Start finals took place on 2 September 2026. Beside it: winning team.",
    },
  },
} as const;

// Johannes' three photos from Heilbronn under the sentence (2026-10-07,
// components/pitch/fotos.tsx; cut by werkzeuge/auszeichnung-fotos), each
// with the day it was taken, as the column under it says it (`date`; `day`
// on a phone, the year left out, the finals named even there: Johannes,
// 2026-10-07) and an alt for whoever can't see it.
export const FOTOS = [
  {
    key: "treppenhaus",
    src: treppenhaus,
    date: { de: "27.08.2026", en: "27 Aug 2026" },
    day: { de: "27.08.", en: "27 AUG" },
    alt: {
      de: "Ein Treppenhaus aus Holz und Stahl unter einem Glasdach, Heilbronn, 27. August 2026.",
      en: "A stairwell of wood and steel under a glass roof, Heilbronn, 27 August 2026.",
    },
  },
  {
    key: "bruecke",
    src: bruecke,
    date: { de: "28.08.2026", en: "28 Aug 2026" },
    day: { de: "28.08.", en: "28 AUG" },
    alt: {
      de: "Die weißen Bögen einer Fußgängerbrücke vor einer goldenen Gewitterwolke, Heilbronn, 28. August 2026.",
      en: "The white arches of a footbridge against a golden thundercloud, Heilbronn, 28 August 2026.",
    },
  },
  {
    key: "finaltag",
    src: finaltag,
    date: { de: "02.09.2026 · Finale", en: "2 Sep 2026 · Finals" },
    day: { de: "02.09. · Finale", en: "2 Sep · Finals" },
    alt: {
      de: "Bürobauten und Schornsteine im Abendlicht, Heilbronn, 2. September 2026, am Tag des Finales.",
      en: "Office buildings and chimneys in the evening light, Heilbronn, 2 September 2026, the day of the finals.",
    },
  },
] as const;

/** The photos in one language. */
export function fotosFor(locale: Locale) {
  return FOTOS.map((f) => ({ key: f.key, src: f.src, date: f.date[locale], day: f.day[locale], alt: f.alt[locale] }));
}

// The founders on /about (Johannes, 2026-10-08: "a team section … with our
// profile pictures from LinkedIn and our links to LinkedIn"), Simon left:
// name, role and what each studies where. Their photos are their LinkedIn
// pictures exactly as they are there (werkzeuge/team-fotos).
export const TEAM = {
  title: { de: "Unser Team", en: "Our Team" },
  people: [
    {
      key: "simon",
      name: "Simon Waiß",
      photo: simon,
      linkedin: "https://www.linkedin.com/in/simonwaiss/",
      role: { de: "Co-Founder", en: "Co-Founder" },
      study: { de: "Physik", en: "Physics" },
      uni: { de: "Universität Tübingen", en: "University of Tübingen" },
    },
    {
      key: "johannes",
      name: "Johannes Koch",
      photo: johannes,
      linkedin: "https://www.linkedin.com/in/johanneskochraban/",
      role: { de: "Co-Founder", en: "Co-Founder" },
      study: { de: "Anthropologie", en: "Anthropology" },
      uni: { de: "Universität Heidelberg", en: "Heidelberg University" },
    },
  ],
  alt: { de: "Porträt von", en: "Portrait of" },
  on: { de: "auf LinkedIn", en: "on LinkedIn" },
} as const;

/** The founders in one language. */
export function teamFor(locale: Locale) {
  return TEAM.people.map((p) => ({
    key: p.key,
    name: p.name,
    photo: p.photo,
    linkedin: p.linkedin,
    role: p.role[locale],
    study: p.study[locale],
    uni: p.uni[locale],
    alt: `${TEAM.alt[locale]} ${p.name}`,
    label: `${p.name} ${TEAM.on[locale]}`,
  }));
}

/** /about in Markdown: the AI Start award and current Incubator status, the
 *  map by its alt text and the photos by theirs, and the team. */
export function markdown(locale: Locale): string {
  return blocks(
    `# ${T[locale].label}`,
    `## ${AWARD[locale].title}`,
    AWARD[locale].text,
    `*${AWARD[locale].now}*`,
    `*${AWARD[locale].map.alt}*`,
    ...fotosFor(locale).map((foto) => image(foto.alt, foto.src.src)),
    `## ${TEAM.title[locale]}`,
    ...teamFor(locale).map((p) =>
      blocks(
        `### ${p.name}`,
        image(p.alt, p.photo.src),
        `${p.role} · ${p.study}, ${p.uni} · [LinkedIn](${p.linkedin})`,
      ),
    ),
  );
}
