import type { Locale } from "@/utils/locale";
import { blocks, link, list } from "@/utils/markdown";

// The home page's words, in both languages: page.tsx sets them on the page,
// markdown() below writes the same words for agents (utils/markdown.ts).
// Every sentence is a draft until the founders sign it off; the app is
// addressed with "Du", as inside the app.
export const T = {
  de: {
    // The question production leads ask us themselves (Johannes picked it,
    // 10.12.2026; before: „Behält Wissen wenn Leute gehen.“). ledeEm: the
    // longest line in Inter, measured, plus 2.5 % air like before.
    lede: "Wie haben wir\ndas letztes Mal\ngemacht?",
    ledeEm: 6.8,
    // Where we are now, a small label over the deck (Johannes, 10.12.2026).
    now: "Im Campus Founders Incubator, Heilbronn",
    deck: "Einmal beim Arbeiten aufnehmen. Raban macht daraus\nklare Schritte. Jeder Kollege kann sie\ndirekt an der Maschine nachmachen.",
    why: {
      label: "Warum Raban",
      display: "Das Wichtigste steht in keinem Ordner.",
      sub: "Es steckt in den Händen und Köpfen weniger Menschen. Gehen sie in Rente oder wechseln sie, geht es mit. Raban hält es so fest, wie sie es zeigen: als Video, Schritt für Schritt.",
      principles: [
        ["Zeigen statt schreiben", "Wer eine Aufgabe kann, macht sie einmal vor und nimmt sie freihändig auf. Aufschreiben muss niemand etwas."],
        ["An der Maschine", "Auf dem Tablet am Arbeitsplatz läuft das Video, Schritt für Schritt, so oft wie nötig."],
        ["Auch nachts", "Sind die Teamleiter zu Hause, ist ihr Vorgehen trotzdem da. Einmal von ihnen gezeigt, jederzeit am Tablet abrufbar."],
      ],
    },
    how: "So arbeitet Raban",
    rows: [
      {
        tag: "01 Aufnehmen",
        panel: "Video aufnehmen",
        scene: "record",
        alt: "In einem Auftrag tippt jemand auf „Video aufnehmen“ und filmt, wie die Stanzform gewechselt wird; danach sieht sich Raban das Video an, und der neue Ablauf steht als Entwurf mit fünf Schritten im Auftrag.",
        title: "Einmal freihändig aufnehmen.",
        body: "Die Leitung legt Kunde und Auftrag an. Wer die Aufgabe kann, öffnet den Auftrag, tippt auf „Video aufnehmen“ und macht sie einmal vor, wie für einen Azubi.",
        points: [
          "Freihändig beim Arbeiten aufnehmen, mit Brust- oder Kopfhalterung bleiben beide Hände frei",
          "Einmalig und freiwillig aufgenommen, keine dauerhafte Überwachung",
          "Einfach dabei erklären, ohne Formular und ohne Text",
        ],
      },
      {
        tag: "02 Schritte",
        panel: "Schritte anpassen",
        scene: "check",
        alt: "Raban hat das Video in fünf Schritte geteilt, jeder mit seinem Anfang auf der Leiste; bei Bedarf schiebt man den Anfang von Schritt 3 ein Stück weiter und speichert.",
        title: "Raban teilt das Video in Schritte.",
        body: "Raban sieht sich das Video an und setzt alle Schritte mit Namen und Zeitmarke. Wer will, schiebt einen Anfang nach oder nimmt einen einzelnen Schritt neu auf. Sofort fertig, ohne extra Schreibarbeit.",
        points: [
          "Jeder Schritt beginnt exakt dort, wo er im Video beginnt",
          "Einzelne Schritte neu aufnehmen, ohne von vorn anzufangen",
          "Direkt einsatzbereit, bei Bedarf jederzeit anpassbar",
        ],
      },
      {
        tag: "03 Nachmachen",
        panel: "An der Maschine",
        scene: "follow",
        alt: "An der Maschine läuft das Video von Schritt 2, die Nummern auf der Leiste zeigen die Schritte; ein Tipp auf „Weiter“, und Schritt 3 läuft.",
        title: "An der Maschine läuft nur das Video.",
        body: "Wer die Aufgabe zum ersten Mal macht, öffnet den Ablauf und schaut zu. Bei Fragen einfach per Sprache fragen, und Raban springt sofort zur passenden Stelle im Video. Auf Wunsch spricht die Erklärung auch in der Sprache jedes Mitarbeiters.",
        points: [
          "Ein Schritt auf einmal, so oft wie nötig",
          "Per Sprache fragen und direkt zur passenden Video-Stelle springen",
          "Auf Wunsch in der Sprache jedes Mitarbeiters erklärt",
        ],
      },
    ],
    pricing: {
      label: "Preise",
      title: "Preise",
      stats: [
        ["0 €", "im Pilot für einen Ablauf an einer Maschine aus eurem Alltag."],
        ["10 Min.", "reicht für die erste Aufnahme an der Maschine. Kein IT-Projekt, kein extra Schreiben."],
        ["Danach", "ein klarer, fairer Monatspreis. Erst, wenn der Pilot euch im Alltag überzeugt hat."],
      ],
      promise:
        "Der Pilot kostet euch nichts und verpflichtet zu nichts. Ob und wie es danach weitergeht, entscheidet ihr erst nach dem Pilot.",
    },
    data: {
      label: "Eure Daten",
      display: "Euer Wissen gehört euch.",
      sub: "Was Raban für euch festhält, könnt ihr euch jederzeit selbst herausholen: Ein Klick, und alles ist als ZIP gepackt.",
      cta: "Pilot anfragen",
      // Words in the zipper of the section (2026-10-04; since 2026-12-08 what the app holds now).
      items: ["Videos", "Abläufe", "Schritte"],
      zipperAlt: "Ein Reißverschluss schließt sich über Videos, Abläufen und Schritten; am Schieber hängt „ZIP“.",
    },
    faq: {
      title: "Häufige Fragen",
      items: [
        {
          q: "Wie sichern wir das Wissen eines Mitarbeiters, bevor er in Rente geht?",
          a: "Fangt an, solange die Person noch da ist. Sie macht ihre Aufgaben einmal vor, nimmt sie freihändig auf und erklärt sie, wie sie es einem Azubi erklären würde. Raban teilt jedes Video in Schritte, und euer Team kann sie sofort nutzen.",
        },
        {
          q: "Für welche Betriebe ist Raban gedacht?",
          a: "Für Betriebe, in denen wichtiges Können in den Händen und Köpfen einiger erfahrener Leute steckt, vor allem in der Fertigung.",
        },
        {
          q: "Unsere Leute haben wenig Zeit und schreiben nicht gern. Geht das trotzdem?",
          a: "Ja. Niemand muss schreiben. Die Aufgabe wird einmal gemacht und dabei freihändig aufgenommen. Das dauert so lange wie die Aufgabe selbst.",
        },
        {
          q: "Was ist anders als Videos auf einem Laufwerk?",
          a: "Ein Video auf dem Laufwerk muss man finden und durchspulen. In Raban liegt es bei seinem Auftrag, ist in Schritte geteilt, und bei einer Frage per Sprache springt das Tablet sofort zur passenden Stelle.",
        },
        {
          q: "Woher wissen wir, dass die Schritte stimmen?",
          a: "Jeder Ablauf ist das Video eures eigenen Fachmanns. Raban teilt es nur ein und benennt die Schritte, ohne etwas dazuzuerfinden. Jeder Schritt lässt sich jederzeit verschieben oder neu aufnehmen.",
        },
        {
          q: "Was brauchen wir dafür?",
          a: "Für die Aufnahme eine Brust- oder Kopfhalterung, damit beim Arbeiten beide Hände frei bleiben. An der Maschine genügt ein vorhandenes Tablet oder ein Rechner mit Browser. Installiert oder angeschlossen wird nichts.",
        },
        {
          q: "Werden Mitarbeiter bei der Arbeit dauerhaft gefilmt?",
          a: "Nein. Aufgenommen wird nur einmalig und freiwillig, wenn ein erfahrener Mitarbeiter einen Ablauf vorführt. Im laufenden Betrieb läuft keine Kamera, und Raban dient nie zur Mitarbeiterkontrolle.",
        },
        {
          q: "Wo liegen unsere Daten, und wem gehören sie?",
          a: "Eure Abläufe liegen auf Servern in Frankfurt, und sie gehören euch. Ihr holt sie euch jederzeit selbst als ZIP. Welche KI-Dienste wo rechnen, legen wir vor dem Start offen.",
        },
        {
          q: "Wie fangen wir an?",
          a: "Schreibt uns an humans@raban.ai. Wir fangen mit dem einen Ablauf an, der euch heute am meisten kostet.",
        },
      ],
    },
  },
  en: {
    lede: "How did we\ndo this\nlast time?",
    ledeEm: 5.6,
    now: "In the Campus Founders Incubator, Heilbronn",
    deck: "Record a task once while working. Raban turns it into\nclear steps. Any colleague can follow\nthem right at the machine.",
    why: {
      label: "Why Raban",
      display: "What matters most isn't in any folder.",
      sub: "It lives in the hands and heads of a few people. When they retire or move on, it leaves with them. Raban holds on to it the way they show it: on video, step by step.",
      principles: [
        ["Show, don't write", "Whoever knows a task does it once and records it hands-free. Nobody has to write anything down."],
        ["At the machine", "The tablet at the workstation plays the video, step by step, as often as needed."],
        ["At night too", "When the team leads are home, their way of doing it is still there. Shown once by them, ready at the tablet anytime."],
      ],
    },
    how: "How Raban works",
    rows: [
      {
        tag: "01 Record",
        panel: "Record video",
        scene: "record",
        alt: "In a job, someone taps “Record video” and films the die being changed; then Raban watches the video, and the new process stands in the job as a draft with five steps.",
        title: "Record it once, hands-free.",
        body: "Management sets up the customer and the job. Whoever knows the task opens the job, taps “Record video” and does it once, the way they'd show a trainee.",
        points: [
          "Record hands-free while working with a chest or head mount, keeping both hands free",
          "Recorded once and voluntarily, no continuous monitoring",
          "Explain as you go, with no form and no text",
        ],
      },
      {
        tag: "02 Steps",
        panel: "Adjusting steps",
        scene: "check",
        alt: "Raban has split the video into five steps, each with its start on the bar; if needed, you adjust the start of step 3 and save.",
        title: "Raban splits the video into steps.",
        body: "Raban watches the video and sets every step with a name and timestamp. If anything needs tweaking, you adjust a start point or re-record a single step. Ready right away, with no extra writing.",
        points: [
          "Every step starts right where it starts in the video",
          "Re-record single steps without starting over",
          "Ready to use right away, easy to adjust anytime",
        ],
      },
      {
        tag: "03 Follow",
        panel: "At the machine",
        scene: "follow",
        alt: "At the machine the video of step 2 plays, the numbers on the bar show the steps; one tap on “Next” and step 3 plays.",
        title: "At the machine, only the video plays.",
        body: "Whoever does the task for the first time opens the process and watches. If a question comes up, just ask by voice and Raban jumps straight to the right moment in the video. When needed, the explanation plays in each worker's own language.",
        points: [
          "One step at a time, as often as needed",
          "Ask by voice and jump straight to the right clip",
          "Explained in each worker's own language when needed",
        ],
      },
    ],
    pricing: {
      label: "Pricing",
      title: "Pricing",
      stats: [
        ["€0", "In the pilot, for one everyday task at one of your machines."],
        ["10 min", "Is enough for the first recording at the machine. No IT project, no extra writing."],
        ["After", "A clear, fair monthly price. Only once the pilot has convinced you in daily work."],
      ],
      promise:
        "The pilot costs you nothing and comes with no obligation. You decide whether and how to continue only after the pilot.",
    },
    data: {
      label: "Your data",
      display: "Your knowledge is yours.",
      sub: "What Raban holds on to for you, you can take out yourself at any time: one click, and it's all zipped up.",
      cta: "Request a pilot",
      items: ["Videos", "Processes", "Steps"],
      zipperAlt: "A zipper closes over videos, processes and steps; a tag reading “ZIP” hangs from its slider.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "How do we secure an employee's knowledge before they retire?",
          a: "Start while the person is still there. They do their tasks once, record them hands-free and explain them the way they'd explain them to a trainee. Raban splits each video into steps so your team can use them right away.",
        },
        {
          q: "Which companies is Raban for?",
          a: "For companies where important know-how sits in the hands and heads of a few experienced people, above all in manufacturing.",
        },
        {
          q: "Our people are short on time and don't like writing. Does it still work?",
          a: "Yes. Nobody has to write. The task is done once and recorded hands-free along the way. It takes as long as the task itself.",
        },
        {
          q: "How is this different from videos on a shared drive?",
          a: "A video on a drive has to be found and scrubbed through. In Raban it sits with its job, is split into steps, and when someone asks by voice the tablet jumps straight to the right moment.",
        },
        {
          q: "How do we know the steps are right?",
          a: "Every process is your own expert's video. Raban only divides it up and names the steps without inventing anything. Any step can be adjusted or re-recorded anytime.",
        },
        {
          q: "What do we need for it?",
          a: "For recording, a chest or head mount so both hands stay free while working. At the machine, an existing tablet or computer with a browser is enough. Nothing needs to be installed or connected to your systems.",
        },
        {
          q: "Are employees filmed continuously at work?",
          a: "No. Recording happens only once and voluntarily, when an experienced employee demonstrates a task. No camera runs during normal work, and Raban is never used to monitor staff.",
        },
        {
          q: "Where does our data live, and who owns it?",
          a: "Your processes are stored on servers in Frankfurt, and they're yours. You can take them out yourself as a ZIP at any time. Which AI services run where, we disclose before you start.",
        },
        {
          q: "How do we start?",
          a: "Write to humans@raban.ai. We start with the one process that costs you the most today.",
        },
      ],
    },
  },
} as const;

/** The home page in Markdown: the hero as the title, then each section under
 *  its label, the rows with what their window shows (the windows are drawn,
 *  so there is no picture to link), the prices, who owns the data (with what
 *  the drawn zipper shows) and the questions. */
export function markdown(locale: Locale): string {
  const t = T[locale];
  return blocks(
    `# ${t.lede.replace(/\n/g, " ")}`,
    t.deck.replace(/\n/g, " "),
    `*${t.now}*`,
    `## ${t.why.label}`,
    `**${t.why.display}**`,
    t.why.sub,
    list(t.why.principles.map(([label, text]) => `**${label}:** ${text}`)),
    `## ${t.how}`,
    ...t.rows.map((row) =>
      blocks(
        `### ${row.tag}`,
        `**${row.title}**`,
        row.body,
        list(row.points),
        `*${row.panel}: ${row.alt}*`,
      ),
    ),
    `## ${t.pricing.title}\\*`,
    list(t.pricing.stats.map(([value, label]) => `**${value}:** ${label}`)),
    `\\*${t.pricing.promise}`,
    `## ${t.data.label}`,
    `**${t.data.display}**`,
    t.data.sub,
    link(t.data.cta, "/contact"),
    `*${t.data.zipperAlt}*`,
    `## ${t.faq.title}`,
    ...t.faq.items.map(({ q, a }) => blocks(`### ${q}`, a)),
  );
}
