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
    deck: "Raban hat die Antwort: Ein Erfahrener\nfilmt die Aufgabe einmal, Raban teilt das\nVideo in Schritte, und wer sie nächstes\nMal macht, folgt ihnen an der Maschine.",
    why: {
      label: "Warum Raban",
      display: "Das Wichtigste steht in keinem Ordner.",
      sub: "Es steckt in den Händen und Köpfen weniger Menschen. Gehen sie in Rente oder wechseln sie, geht es mit. Raban hält es so fest, wie sie es zeigen: als Video, Schritt für Schritt.",
      principles: [
        ["Zeigen statt schreiben", "Wer eine Aufgabe kann, macht sie einmal vor und filmt dabei. Aufschreiben muss niemand etwas."],
        ["An der Maschine", "Auf dem Tablet am Arbeitsplatz läuft das Video, Schritt für Schritt, so oft wie nötig."],
        ["Auch nachts", "Sind die Teamleiter zu Hause, ist ihr Vorgehen trotzdem da: von ihnen gezeigt, von der Leitung geprüft."],
      ],
    },
    how: "So arbeitet Raban",
    rows: [
      {
        tag: "01 Aufnehmen",
        panel: "Video aufnehmen",
        scene: "record",
        alt: "In einem Auftrag tippt jemand auf „Video aufnehmen“ und filmt, wie die Stanzform gewechselt wird; danach sieht sich Raban das Video an, und der neue Ablauf steht als Entwurf mit fünf Schritten im Auftrag.",
        title: "Film es einmal.",
        body: "Die Leitung legt Kunde und Auftrag an. Wer die Aufgabe kann, öffnet den Auftrag, tippt auf „Video aufnehmen“ und macht sie einmal vor, wie für einen Azubi.",
        points: [
          "Mit Tablet, Handy oder Halterung am Brustgurt oder Kopf für freie Hände",
          "Einmalig und freiwillig gefilmt, keine dauerhafte Überwachung",
          "Einfach dabei erklären, ohne Formular und ohne Text",
        ],
      },
      {
        tag: "02 Prüfen",
        panel: "Schritte prüfen",
        scene: "check",
        alt: "Raban hat das Video in fünf Schritte geteilt, jeder mit seinem Anfang auf der Leiste; die Leitung schiebt den Anfang von Schritt 3 ein Stück weiter, tippt auf den Haken und dann auf „Geprüft“.",
        title: "Raban teilt das Video in Schritte.",
        body: "Raban sieht sich das Video an und setzt die Schritte: jeder mit Namen und der Stelle, an der er beginnt. Die Leitung schiebt nach, wo es nicht passt, und tippt auf „Geprüft“. Erst dann gilt der Ablauf für alle.",
        points: [
          "Jeder Schritt beginnt, wo er im Video beginnt",
          "Einzelne Schritte neu aufnehmen, ohne von vorn anzufangen",
          "Nichts gilt, bevor ein Mensch es geprüft hat",
        ],
      },
      {
        tag: "03 Nachmachen",
        panel: "An der Maschine",
        scene: "follow",
        alt: "An der Maschine läuft das Video von Schritt 2, die Nummern auf der Leiste zeigen die Schritte; ein Tipp auf „Weiter“, und Schritt 3 läuft.",
        title: "An der Maschine siehst du nur das Video.",
        body: "Wer die Aufgabe zum ersten Mal macht, öffnet den Ablauf und schaut zu. Die Nummern auf der Leiste zeigen die Schritte, „Zurück“ zeigt einen noch einmal, „Weiter“ springt zum nächsten.",
        points: [
          "Ein Schritt auf einmal, so oft wie nötig",
          "Kein Text, nur das Video des Fachmanns",
          "Ein Tablet je Arbeitsplatz genügt",
        ],
      },
    ],
    pricing: {
      label: "Preise",
      title: "Preise",
      stats: [
        ["0 €", "im Pilot für einen Ablauf an einer Maschine aus eurem Alltag."],
        ["1 Ablauf", "als Aufwand. Das Aufnehmen dauert so lange wie die Aufgabe selbst, ohne extra Schreiben."],
        ["Danach", "offen und fair. Bezahlt wird erst, wenn Raban im Alltag messbar hilft."],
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
          a: "Fangt an, solange die Person noch da ist. Sie macht ihre Aufgaben einmal vor, filmt dabei und erklärt sie, wie sie es einem Azubi erklären würde. Raban teilt jedes Video in Schritte, eure Leitung prüft sie.",
        },
        {
          q: "Für welche Betriebe ist Raban gedacht?",
          a: "Für Betriebe, in denen wichtiges Können in den Händen und Köpfen einiger erfahrener Leute steckt, vor allem in der Fertigung.",
        },
        {
          q: "Unsere Leute haben wenig Zeit und schreiben nicht gern. Geht das trotzdem?",
          a: "Ja. Niemand muss schreiben: Die Aufgabe wird einmal gemacht und dabei gefilmt. Das dauert so lange wie die Aufgabe selbst.",
        },
        {
          q: "Was ist anders als Videos auf einem Laufwerk?",
          a: "Ein Video auf dem Laufwerk muss man finden und durchspulen. In Raban liegt es bei seinem Auftrag, ist in Schritte geteilt, und an der Maschine läuft genau der Schritt, der gerade dran ist.",
        },
        {
          q: "Woher wissen wir, dass die Schritte stimmen?",
          a: "Jeder Ablauf ist das Video eures eigenen Fachmanns. Raban teilt es nur ein und benennt die Schritte. Bevor ein Ablauf für alle gilt, prüft ihn eure Leitung, und sie kann jeden Schritt verschieben oder neu aufnehmen.",
        },
        {
          q: "Was brauchen wir dafür?",
          a: "Ein Tablet, ein Handy oder einen Rechner mit Browser. Beim Vorführen hilft eine Halterung am Brustgurt oder Kopf, damit beide Hände frei bleiben. Installiert oder angeschlossen wird nichts.",
        },
        {
          q: "Werden Mitarbeiter bei der Arbeit dauerhaft gefilmt?",
          a: "Nein. Gefilmt wird nur einmalig und freiwillig, wenn ein erfahrener Mitarbeiter einen Ablauf vorführt. Im laufenden Betrieb läuft keine Kamera, und Raban dient nie zur Mitarbeiterkontrolle.",
        },
        {
          q: "Wo liegen unsere Daten, und wem gehören sie?",
          a: "Eure Abläufe liegen bei unserem Datenbank-Anbieter in Frankfurt, und sie gehören euch: Ihr holt sie euch jederzeit selbst als ZIP. Welche KI-Dienste wo rechnen, legen wir vor dem Start offen.",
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
    deck: "Raban keeps the answer: an expert films\nthe task once, Raban splits the video\ninto steps, and whoever does it next\nfollows them at the machine.",
    why: {
      label: "Why Raban",
      display: "What matters most isn't in any folder.",
      sub: "It lives in the hands and heads of a few people. When they retire or move on, it leaves with them. Raban holds on to it the way they show it: on video, step by step.",
      principles: [
        ["Show, don't write", "Whoever knows a task does it once and films it. Nobody has to write anything down."],
        ["At the machine", "The tablet at the workstation plays the video, step by step, as often as needed."],
        ["At night too", "When the team leads are home, their way of doing it is still there: shown by them, checked by management."],
      ],
    },
    how: "How Raban works",
    rows: [
      {
        tag: "01 Record",
        panel: "Record video",
        scene: "record",
        alt: "In a job, someone taps “Record video” and films the die being changed; then Raban watches the video, and the new process stands in the job as a draft with five steps.",
        title: "Film it once.",
        body: "Management sets up the customer and the job. Whoever knows the task opens the job, taps “Record video” and does it once, the way they'd show a trainee.",
        points: [
          "With a tablet, phone, or chest or head mount to keep both hands free",
          "Filmed once and voluntarily, no continuous monitoring",
          "Explain as you go, with no form and no text",
        ],
      },
      {
        tag: "02 Check",
        panel: "Checking the steps",
        scene: "check",
        alt: "Raban has split the video into five steps, each with its start on the bar; the lead moves the start of step 3 a little further, taps the check mark and then “Checked”.",
        title: "Raban splits the video into steps.",
        body: "Raban watches the video and sets the steps: each with a name and the point where it starts. Management adjusts what doesn't fit and taps “Checked”. Only then does the process hold for everyone.",
        points: [
          "Every step starts where it starts in the video",
          "Re-record single steps without starting over",
          "Nothing holds before a person has checked it",
        ],
      },
      {
        tag: "03 Follow",
        panel: "At the machine",
        scene: "follow",
        alt: "At the machine the video of step 2 plays, the numbers on the bar show the steps; one tap on “Next” and step 3 plays.",
        title: "At the machine, all you see is the video.",
        body: "Whoever does the task for the first time opens the process and watches. The numbers on the bar show the steps, “Back” shows one again, “Next” jumps to the next.",
        points: [
          "One step at a time, as often as needed",
          "No text, just the expert's video",
          "One tablet per workstation is enough",
        ],
      },
    ],
    pricing: {
      label: "Pricing",
      title: "Pricing",
      stats: [
        ["€0", "In the pilot, for one everyday task at one of your machines."],
        ["1 task", "As your effort. Filming takes as long as the task itself, with no extra writing."],
        ["After", "Open and fair. You only pay once Raban measurably helps in daily work."],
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
          a: "Start while the person is still there. They do their tasks once, film them and explain them the way they'd explain them to a trainee. Raban splits each video into steps, and your management checks them.",
        },
        {
          q: "Which companies is Raban for?",
          a: "For companies where important know-how sits in the hands and heads of a few experienced people, above all in manufacturing.",
        },
        {
          q: "Our people are short on time and don't like writing. Does it still work?",
          a: "Yes. Nobody has to write: the task is done once and filmed along the way. It takes as long as the task itself.",
        },
        {
          q: "How is this different from videos on a shared drive?",
          a: "A video on a drive has to be found and scrubbed through. In Raban it sits with its job, is split into steps, and at the machine exactly the step that's due plays.",
        },
        {
          q: "How do we know the steps are right?",
          a: "Every process is your own expert's video. Raban only divides it up and names the steps. Before a process holds for everyone, your management checks it, and it can move or re-record any step.",
        },
        {
          q: "What do we need for it?",
          a: "A tablet, a phone or a computer with a browser. A chest or head mount keeps both hands free when showing a task at the machine. Nothing needs to be installed or connected to your systems.",
        },
        {
          q: "Are employees filmed continuously at work?",
          a: "No. Filming happens only once and voluntarily, when an experienced employee demonstrates a task. No camera runs during normal work, and Raban is never used to monitor staff.",
        },
        {
          q: "Where does our data live, and who owns it?",
          a: "Your processes are stored with our database provider in Frankfurt, and they're yours: you can take them out yourself as a ZIP at any time. Which AI services run where, we disclose before you start.",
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
