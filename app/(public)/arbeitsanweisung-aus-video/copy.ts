import type { Locale } from "@/utils/locale";
import { blocks, link, list } from "@/utils/markdown";

// The guide's words in both languages: page.tsx sets them, markdown() below
// writes them for agents (utils/markdown.ts). It answers one question people
// ask a search engine or an assistant, in their words, so the title, the first
// paragraph and the headings say it the way they would. What it says about
// Raban must hold in the app today.
export const PATH = "/arbeitsanweisung-aus-video";

export const T = {
  de: {
    label: "Anleitung",
    title: "Arbeitsanweisung aus Video erstellen - Raban",
    description:
      "So wird aus einem Handyvideo eine Arbeitsanweisung für die Fertigung. Mit Tipps zu Kamera, Sicherheit und Betriebsrat.",
    h1: "Arbeitsanweisung aus Video erstellen",
    answer:
      "Ein erfahrener Kollege macht die Aufgabe einmal vor, filmt sie freihändig und erklärt sie dabei. Eine KI teilt das Video in Schritte. Sie prüfen die Schritte, danach macht jeder die Aufgabe am Tablet nach. Schreiben muss dafür niemand.",
    how: "So geht es Schritt für Schritt",
    steps: [
      ["Eine Aufgabe aussuchen", "Fangen Sie mit einer an, die nur einer richtig kann oder die selten vorkommt. Zum Beispiel eine Maschine umrüsten oder ein Auftrag, der einmal im Jahr läuft."],
      ["Das Handy an Brust oder Stirn befestigen", "So bleiben beide Hände frei. Nehmen Sie das Handy quer und mit Weitwinkel und neigen Sie es etwas nach unten."],
      ["Fünf Sekunden zur Probe filmen", "Sind beide Hände und das Werkstück im Bild? Erst dann richtig aufnehmen."],
      ["Vormachen und dabei erklären", "Reden Sie wie mit einem Azubi. Sagen Sie auch, warum Sie etwas so machen und woran Sie merken, dass es passt."],
      ["Die Schritte prüfen", "Die KI schlägt vor, wo ein Schritt anfängt. Wer die Aufgabe kann, sieht sie einmal durch und schiebt einen falschen Anfang an die richtige Stelle."],
      ["Jemanden nachmachen lassen", "Am besten jemanden, der die Aufgabe noch nie gemacht hat. Wo er stockt, fehlt noch etwas."],
    ],
    care: "Worauf Sie achten sollten",
    points: [
      ["Arbeitssicherheit", "An drehenden Maschinen gehört keine Halterung um den Hals. Wo Helmpflicht gilt, kommt das Handy an die Brust. Sprechen Sie das vorher mit Ihrer Fachkraft für Arbeitssicherheit ab."],
      ["Betriebsrat", "Reden Sie vor der ersten Aufnahme mit ihm. Bei Technik, mit der sich Verhalten oder Leistung überwachen lässt, bestimmt er mit (§ 87 Abs. 1 Nr. 6 BetrVG). Es hilft, wenn feststeht, dass nur einzelne Aufgaben gefilmt werden und jeder freiwillig mitmacht."],
      ["Das Handy", "Nehmen Sie eins, das der Firma gehört. Dann muss niemand sein eigenes hergeben."],
    ],
    compare: "Video oder Papier?",
    compareText:
      "Ein Video zeigt Handgriffe und die Reihenfolge. Maße, Toleranzen und Grenzwerte schlägt man auf Papier leichter nach. Eine schriftliche Anweisung, die eine Norm oder Ihr Kunde verlangt, brauchen Sie weiterhin.",
    raban: "Was Raban dabei übernimmt",
    rabanText:
      "Raban ist eine Software für kleine und mittlere Betriebe in der Fertigung. Sie teilt das Video in Schritte und zeigt sie am Arbeitsplatz auf dem Tablet. Die Erklärung gibt es auch auf Polnisch, Rumänisch, Türkisch, Kroatisch, Ukrainisch und Englisch. Wir bauen Raban in Heilbronn und starten Anfang 2027 mit drei Pilotbetrieben in Baden-Württemberg. Der Test ist kostenlos.",
    cta: "Gespräch vereinbaren",
    by: "Simon Waiß und Johannes Koch, Dezember 2026",
  },
  en: {
    label: "Guide",
    title: "Create work instructions from video - Raban",
    description:
      "How a phone video becomes a work instruction for manufacturing. With tips on the camera, safety and the works council.",
    h1: "Create work instructions from video",
    answer:
      "An experienced colleague does the task once, films it hands-free and explains it along the way. An AI splits the video into steps. You check the steps, then anyone can follow the task on a tablet. Nobody has to write anything.",
    how: "Step by step",
    steps: [
      ["Pick one task", "Start with one that only one person really knows or that rarely comes up. Changing over a machine, for example, or a job that runs once a year."],
      ["Mount the phone on the chest or forehead", "That keeps both hands free. Hold the phone sideways, use the wide-angle lens and tilt it down a little."],
      ["Film five seconds as a test", "Are both hands and the workpiece in the picture? Only then record for real."],
      ["Do the task and explain it", "Talk the way you would to a trainee. Also say why you do something and how you can tell it is right."],
      ["Check the steps", "The AI suggests where each step starts. Someone who knows the task goes through it once and moves a wrong start to the right spot."],
      ["Let someone follow it", "Ideally someone who has never done the task. Where they get stuck, something is still missing."],
    ],
    care: "What to watch out for",
    points: [
      ["Safety", "Never wear a mount around the neck at rotating machines. Where hard hats are required, the phone goes on the chest. Clear this with your safety officer first."],
      ["Works council", "Talk to it before the first recording. In Germany it has a say in technology that can monitor behaviour or performance (section 87 (1) no. 6 BetrVG). It helps to settle that only single tasks are filmed and that everyone takes part voluntarily."],
      ["The phone", "Use one that belongs to the company. Then nobody has to hand over their own."],
    ],
    compare: "Video or paper?",
    compareText:
      "A video shows the hand movements and their order. Dimensions, tolerances and limits are easier to look up on paper. You still need any written instruction that a standard or your customer requires.",
    raban: "What Raban does",
    rabanText:
      "Raban is software for small and mid-sized manufacturers. It splits the video into steps and shows them on a tablet at the workplace. The explanation also comes in Polish, Romanian, Turkish, Croatian, Ukrainian and English. We build Raban in Heilbronn, Germany, and start with three pilot companies in Baden-Württemberg in early 2027. The trial is free.",
    cta: "Arrange a call",
    by: "Simon Waiß and Johannes Koch, December 2026",
  },
} as const;

/** The guide in Markdown: the answer first, then the steps as a numbered list. */
export function markdown(locale: Locale): string {
  const t = T[locale];
  return blocks(
    `# ${t.h1}`,
    t.answer,
    `## ${t.how}`,
    t.steps.map(([name, text], i) => `${i + 1}. **${name}.** ${text}`).join("\n"),
    `## ${t.care}`,
    list(t.points.map(([name, text]) => `**${name}:** ${text}`)),
    `## ${t.compare}`,
    t.compareText,
    `## ${t.raban}`,
    t.rabanText,
    link(t.cta, "/contact"),
    `*${t.by}*`,
  );
}
