import bruecke from "@/public/auszeichnung/bruecke.jpg";
import finaltag from "@/public/auszeichnung/finaltag.jpg";
import treppenhaus from "@/public/auszeichnung/treppenhaus.jpg";
import folie01De from "@/public/pitch/de/folie-01.png";
import folie02De from "@/public/pitch/de/folie-02.png";
import folie03De from "@/public/pitch/de/folie-03.png";
import folie04De from "@/public/pitch/de/folie-04.png";
import folie08De from "@/public/pitch/de/folie-08.png";
import folie01 from "@/public/pitch/folie-01.png";
import folie02 from "@/public/pitch/folie-02.png";
import folie03 from "@/public/pitch/folie-03.png";
import folie04 from "@/public/pitch/folie-04.png";
import folie08 from "@/public/pitch/folie-08.png";
import johannes from "@/public/team/johannes.jpg";
import simon from "@/public/team/simon.jpg";
import type { Locale } from "@/utils/locale";
import { blocks, fromReact, image, link } from "@/utils/markdown";

// The words of /about: the page's name (the title for agents, app/md; the
// page itself shows it only in the navbar since 2026-10-01), the AI Start
// award with the current Incubator status, Johannes' three photos from
// Heilbronn, the team section, and the historical September 2026 pitch deck
// tucked into a collapsed archive below the team. page.tsx sets them on the
// page, markdown() below writes them for agents (utils/markdown.ts).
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
    text: "Wir werden von den Campus Founders in Heilbronn gefördert und sind dort im Incubator. Im September 2026 waren wir eines der Gewinnerteams ihres Wettbewerbs AI Start.",
    map: {
      place: "Heilbronn",
      finals: "Finale · 02.09.2026",
      win: "Gewinnerteam",
      alt: "Eine Punktkarte von Deutschland; zwei Linien finden Heilbronn, wo am 2. September 2026 das Finale von AI Start war. Daneben: Gewinnerteam.",
    },
  },
  en: {
    title: "Among the winning teams.",
    text: "We are supported by the Campus Founders in Heilbronn and are part of their incubator. In September 2026 we were one of the winning teams in their AI Start competition.",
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

// Historical archive wrapper around the original 2 September 2026 stage pitch
// deck (components/pitch/archiv.tsx): collapsed by default below the team
// section so visitors and agents always see it clearly marked as historical.
export const ARCHIVE = {
  de: {
    label: "Archiv · 02.09.2026",
    title: "Unser erster Pitch beim AI Start",
    subtitle: "Fünf Folien darüber, warum es Raban gibt und wer wir sind.",
    notice: "Ein Auszug aus unserem ersten Pitch vom 2. September 2026. Seitdem hat sich Raban weiterentwickelt.",
    currentLinkLabel: "So funktioniert Raban heute",
    deckTitle: "Unser Pitch Deck",
    deckNote: "Auszug · 02.09.2026",
    slidePrefix: "Archiv 02.09.2026 ·",
  },
  en: {
    label: "Archive · 2 Sep 2026",
    title: "Our first pitch at AI Start",
    subtitle: "Five slides on why Raban exists and who we are.",
    notice: "An excerpt from our first pitch on 2 September 2026. Raban has moved on since then.",
    currentLinkLabel: "How Raban works today",
    deckTitle: "Our Pitch Deck",
    deckNote: "Excerpt · 2 Sep 2026",
    slidePrefix: "Archive 2 Sep 2026 ·",
  },
} as const;

// The slides are pictures, so each one's text is written out as its alt.
// Each picture sits in a white box; `ground` paints that box in the slide's
// own colour where the slide isn't white. While a slide moves, Safari can
// draw the picture a fraction of a pixel short of its box, and on the red
// last slide the box's white showed as a hairline down its right edge
// (Johannes, 2026-10-01); in the slide's own red, nothing shows.
// An excerpt of the deck of 2 September 2026: the slides on the problem and the
// founders (Simon, 2026-12-22); the slides on the old product, prices and pilot
// are gone.
export const SLIDES = [
  {
    src: { en: folie01, de: folie01De },
    alt: {
      en: "Raban. Keeps knowledge inside the company when the experts who carry it leave.",
      de: "Raban. Hält Wissen im Unternehmen, wenn die Experten, die es tragen, gehen.",
    },
    speaker: "Johannes",
    script: {
      en: (
        <>
          Hey, welcome! Now even if AGI would arrive tomorrow — its effects, the trickle-down into our physical world,
          into the moving parts of a company — its processes and people still take an enormous amount of effort to
          integrate. Because at the core of each company lies its <em>specific knowledge</em>. How to do stuff.
        </>
      ),
      de: (
        <>
          Hey, willkommen! Selbst wenn AGI morgen da wäre — bis sie in unserer physischen Welt ankommt, in den
          beweglichen Teilen eines Unternehmens, in seinen Abläufen und bei seinen Menschen, ist es noch ein enormer
          Aufwand. Denn im Kern jedes Unternehmens liegt sein <em>spezifisches Wissen</em>. Wie man die Dinge macht.
        </>
      ),
    },
  },
  {
    src: { en: folie02, de: folie02De },
    alt: {
      en: "Where company knowledge lives: documented, in unconnected systems; undocumented, in people.",
      de: "Wo Unternehmenswissen steckt: dokumentiert, in isolierten Systemen; undokumentiert, in den Köpfen.",
    },
    speaker: "Johannes",
    script: {
      en: "And that knowledge lives in two places. Documented, in scattered systems. And undocumented, in the people who make the company run. And one of those two walks out the door when it's time for retirement.",
      de: "Und dieses Wissen steckt an zwei Orten. Dokumentiert, in verstreuten Systemen. Und undokumentiert, in den Menschen, die das Unternehmen am Laufen halten. Und einer dieser beiden Orte geht zur Tür hinaus, sobald die Rente kommt.",
    },
  },
  {
    src: { en: folie03, de: folie03De },
    alt: {
      en: "1 in 3 industrial companies lose knowledge they cannot replace when their people retire. Source: DIHK Fachkräftereport 2025.",
      de: "1 von 3 Industrieunternehmen verliert unersetzbares Wissen, wenn Beschäftigte in Rente gehen. Quelle: DIHK Fachkräftereport 2025.",
    },
    speaker: "Johannes",
    script: {
      en: "Last year, the DIHK Fachkräftereport asked twenty-two thousand German companies. And one in three industrial companies said: when our people retire, we lose company-specific knowledge we cannot replace.",
      de: "Letztes Jahr hat der DIHK-Fachkräftereport 22.000 deutsche Unternehmen befragt. Und jedes dritte Industrieunternehmen sagte: Wenn unsere Leute in Rente gehen, verlieren wir betriebsspezifisches Wissen, das wir nicht ersetzen können.",
    },
  },
  {
    src: { en: folie04, de: folie04De },
    alt: {
      en: "The next four years: 3,000,000 people will leave small and mid-sized companies within four years, in Germany alone. Source: IW-Kurzbericht 2026.",
      de: "Die nächsten vier Jahre: 3.000.000 Menschen verlassen kleine und mittlere Unternehmen innerhalb von vier Jahren, allein in Deutschland. Quelle: IW-Kurzbericht 2026.",
    },
    speaker: "Johannes",
    script: {
      en: "Now the timing. Fourteen million baby boomers are still working today. By 2030 — half of them are gone. This means that three million workers will be walking out of Mittelstand companies within the next four years — in Germany alone.",
      de: "Jetzt zum Timing. 14 Millionen Babyboomer arbeiten heute noch. Bis 2030 ist die Hälfte von ihnen weg. Das heißt: In den nächsten vier Jahren verlassen drei Millionen Beschäftigte den Mittelstand — allein in Deutschland.",
    },
  },
  {
    src: { en: folie08, de: folie08De },
    alt: {
      en: "About us: Simon Waiß, Physics, Universität Tübingen; Johannes Koch, Anthropology, Universität Heidelberg.",
      de: "Über uns: Simon Waiß, Physik, Universität Tübingen; Johannes Koch, Anthropologie, Universität Heidelberg.",
    },
    speaker: "Johannes",
    script: {
      en: "I study anthropology. We try to understand a system from within, and make out what the units of relevance are — because a company is, foremost, a social system. Simon studies physics. They take those units of relevance and make them concrete, measurable and transformable. Simon and I are aligned in purpose and intention. We appreciate each other's thinking. Together, we capture knowledge that is not yet documented and transform it into an output that is easy to understand and simple to access — through our human-native interface.",
      de: "Ich studiere Anthropologie. Wir versuchen, ein System von innen zu verstehen und herauszufinden, was darin die relevanten Einheiten sind — denn ein Unternehmen ist vor allem ein soziales System. Simon studiert Physik. Physiker nehmen diese Einheiten und machen sie konkret, messbar und veränderbar. Simon und ich sind uns in Ziel und Absicht einig. Wir schätzen, wie der andere denkt. Gemeinsam erfassen wir Wissen, das noch nicht dokumentiert ist, und machen daraus etwas, das leicht zu verstehen und einfach zu finden ist — über unsere natürliche Schnittstelle.",
    },
  },
];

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

/** The historical pitch slides in one language: picture, alt and script. */
export function slidesFor(locale: Locale) {
  return SLIDES.map((slide) => ({
    ...slide,
    src: slide.src[locale],
    alt: slide.alt[locale],
    script: slide.script[locale],
  }));
}

/** /about in Markdown: the AI Start award and current Incubator status, the
 *  map by its alt text and the photos by theirs, the team, and below it the
 *  clearly marked historical archive of the 2 September 2026 pitch deck with
 *  a link to current product and pricing on the home page. */
export function markdown(locale: Locale): string {
  const pad = (k: number) => String(k).padStart(2, "0");
  const a = ARCHIVE[locale];
  return blocks(
    `# ${T[locale].label}`,
    `## ${AWARD[locale].title}`,
    AWARD[locale].text,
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
    `## ${a.title}`,
    `> ${a.notice} ${link(a.currentLinkLabel, "/")}.`,
    ...slidesFor(locale).map((slide, i) =>
      blocks(
        `### ${a.slidePrefix} ${pad(i + 1)} / ${pad(SLIDES.length)} · ${slide.speaker}`,
        image(slide.alt, slide.src.src),
        fromReact(slide.script),
      ),
    ),
  );
}
