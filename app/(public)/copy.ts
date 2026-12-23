import type { Locale } from "@/utils/locale";
import { blocks, link, list } from "@/utils/markdown";

// The home page's words, in both languages: page.tsx sets them on the page,
// markdown() below writes the same words for agents (utils/markdown.ts).
// Every sentence is a draft until the founders sign it off.
export const T = {
  de: {
    lede: "Einmal zeigen.\nJeder kann es nachmachen.",
    deck: "Ein erfahrener Kollege macht die Aufgabe einmal vor und nimmt sie freihändig auf. Raban macht aus dem Video eine Arbeitsanweisung in Schritten. Die läuft dann direkt am Arbeitsplatz.",
    guide: "So wird aus einem Video eine Arbeitsanweisung",
    cta: "Gespräch vereinbaren",
    film: {
      choose: "Beispiel wählen",
      jump: "Zu Schritt",
      pause: "Film anhalten",
      play: "Film abspielen",
      other: "Das geht mit jeder Aufgabe, die man vormachen kann.",
      tasks: [
        {
          id: "montieren",
          name: "Montieren",
          label: "Beispiel in der Montage. Zwei Hände in Handschuhen prüfen die Zahnräder in einem Motor, legen die Dichtung auf, setzen den Deckel darauf, klopfen ihn fest und stecken die Schrauben ein.",
          length: 14.8,
          steps: [
            { name: "Zahnräder prüfen", from: 0 },
            { name: "Dichtung auflegen", from: 2.8 },
            { name: "Deckel aufsetzen", from: 5.6 },
            { name: "Deckel festklopfen", from: 8.4 },
            { name: "Schrauben einsetzen", from: 11.2 },
          ],
        },
        {
          id: "blech",
          name: "Blech biegen",
          label: "Beispiel an einer Biegemaschine. Eine Hand legt ein Blech an, die Maschine biegt zwei kleine Laschen und am Ende die lange Kante.",
          length: 16.4,
          steps: [
            { name: "Blech anlegen", from: 0 },
            { name: "Erste Lasche biegen", from: 2.8 },
            { name: "Neu anlegen", from: 6 },
            { name: "Zweite Lasche biegen", from: 8.4 },
            { name: "Lange Kante biegen", from: 11.6 },
          ],
        },
        {
          id: "einrichten",
          name: "Maschine einrichten",
          label: "Beispiel an einer CNC-Drehmaschine. Eine Hand gibt am Bedienfeld Werte ein, Anzeige und Spannfutter werden geprüft, dann startet die Maschine und dreht Stahl.",
          length: 16.52,
          steps: [
            { name: "Werte eingeben", from: 0 },
            { name: "Anzeige prüfen", from: 2.8 },
            { name: "Spannfutter messen", from: 5.44 },
            { name: "Starten", from: 8.08 },
            { name: "Drehen", from: 11.08 },
          ],
        },
      ],
    },
    why: {
      display: "Einer kann es.\nUnd wenn er fehlt?",
      cases: [
        ["Nachtschicht", "Die Maschine steht. Wer sie einstellen kann, schläft."],
        ["Seltener Auftrag", "Zuletzt lief er vor einem Jahr. Der Kollege von damals ist nicht mehr da."],
        ["Rente", "Ein Kollege geht nach 30 Jahren. Sein Wissen geht mit."],
      ],
    },
    how: "So funktioniert es",
    rows: [
      {
        scene: "record",
        alt: "An der Station Motormontage tippt jemand auf „Video aufnehmen“ und nimmt auf, wie der Deckel montiert wird. Danach steht der neue Ablauf mit fünf Schritten da.",
        title: "Einmal aufnehmen",
        body: "Wer die Aufgabe kann, macht sie vor und erklärt sie dabei wie einem Azubi. Mit einer Brust- oder Kopfhalterung bleiben beide Hände frei. Aufschreiben muss niemand etwas.",
      },
      {
        scene: "check",
        alt: "Raban hat das Video in fünf Schritte geteilt. Der Anfang von Schritt 3 wird ein Stück weitergeschoben und gespeichert.",
        title: "Raban macht daraus Schritte",
        body: "Raban sieht sich das Video an und teilt es ein. Passt ein Anfang nicht, schieben Sie ihn mit dem Finger an die richtige Stelle.",
      },
      {
        scene: "follow",
        alt: "Am Arbeitsplatz läuft das Video von Schritt 2. Ein Tipp auf „Weiter“, und Schritt 3 läuft.",
        title: "Am Arbeitsplatz nachmachen",
        body: "Der neue Kollege sieht am Tablet einen Schritt nach dem anderen, so oft er will. Die Erklärung gibt es auch auf Polnisch, Rumänisch, Türkisch, Kroatisch, Ukrainisch und Englisch.",
      },
    ],
    start: {
      title: "Wir fangen klein an",
      steps: [
        ["Ein Gespräch", "Sie erzählen uns, wo es bei Ihnen hakt."],
        ["Ein Ablauf", "Wir nehmen ihn gemeinsam bei Ihnen auf."],
        ["Ihr Alltag", "Ihre Leute arbeiten damit und sagen, ob es hilft."],
      ],
      price: "Der Test ist kostenlos. Über einen Preis reden wir erst, wenn Raban Ihnen im Alltag hilft.",
    },
    team: {
      title: "Sie sprechen direkt mit uns",
      body: "Wir sind Simon Waiß und Johannes Koch und bauen Raban am Bildungscampus in Heilbronn. Anfang 2027 starten wir mit drei Pilotbetrieben aus der Fertigung in Baden-Württemberg.",
      people: ["Simon Waiß", "Johannes Koch"],
    },
    trust: {
      title: "Was Ihre Leute und Ihr Betriebsrat wissen wollen",
    },
    faq: [
      {
        q: "Werden Mitarbeiter dauerhaft gefilmt?",
        a: "Nein. Aufgenommen wird ein Ablauf einmal und freiwillig. Im laufenden Betrieb läuft keine Kamera. Raban dient nicht zur Kontrolle von Mitarbeitern.",
      },
      {
        q: "Wem gehören die Videos?",
        a: "Ihnen. Sie laden alles jederzeit selbst als ZIP herunter.",
      },
      {
        q: "Wo liegen die Daten?",
        a: "Auf Servern in Frankfurt. Welche KI-Dienste wo rechnen, legen wir vor dem Start offen.",
      },
      {
        q: "Was brauchen wir dafür?",
        a: "Für die Aufnahme eine Brust- oder Kopfhalterung. Am Arbeitsplatz genügt ein Tablet oder ein Rechner mit Browser. Installiert wird nichts.",
      },
      {
        q: "Was ist anders als Videos auf einem Laufwerk?",
        a: "Ein Video auf dem Laufwerk muss man suchen und durchspulen. In Raban liegt es an der Station und ist in Schritte geteilt.",
      },
    ],
    close: "Wo hakt es bei Ihnen?",
  },
  en: {
    lede: "Show it once.\nAnyone can follow.",
    deck: "An experienced colleague does the task once and records it hands-free. Raban turns the video into a step-by-step work instruction. It then plays right at the workplace.",
    guide: "How to create work instructions from video",
    cta: "Arrange a call",
    film: {
      choose: "Choose an example",
      jump: "Go to step",
      pause: "Pause film",
      play: "Play film",
      other: "This works for any task you can show.",
      tasks: [
        {
          id: "montieren",
          name: "Assembly",
          label: "An example in assembly. Two gloved hands check the gears in an engine, lay on the gasket, put the cover on top, tap it down and insert the bolts.",
          length: 14.8,
          steps: [
            { name: "Check the gears", from: 0 },
            { name: "Lay on the gasket", from: 2.8 },
            { name: "Put on the cover", from: 5.6 },
            { name: "Tap it down", from: 8.4 },
            { name: "Insert the bolts", from: 11.2 },
          ],
        },
        {
          id: "blech",
          name: "Bending metal",
          label: "An example at a bending machine. A hand positions a metal sheet, the machine bends two small tabs and finally the long edge.",
          length: 16.4,
          steps: [
            { name: "Position the sheet", from: 0 },
            { name: "Bend the first tab", from: 2.8 },
            { name: "Reposition", from: 6 },
            { name: "Bend the second tab", from: 8.4 },
            { name: "Bend the long edge", from: 11.6 },
          ],
        },
        {
          id: "einrichten",
          name: "Machine setup",
          label: "An example at a CNC lathe. A hand enters values on the control panel, display and chuck are checked, then the machine starts and turns steel.",
          length: 16.52,
          steps: [
            { name: "Enter values", from: 0 },
            { name: "Check display", from: 2.8 },
            { name: "Measure chuck", from: 5.44 },
            { name: "Start", from: 8.08 },
            { name: "Turn", from: 11.08 },
          ],
        },
      ],
    },
    why: {
      display: "One person knows how.\nWhat if they’re away?",
      cases: [
        ["Night shift", "The machine is down. The person who can set it is asleep."],
        ["A rare order", "It last ran a year ago. The colleague who did it is no longer here."],
        ["Retirement", "A colleague leaves after 30 years. The know-how leaves too."],
      ],
    },
    how: "How it works",
    rows: [
      {
        scene: "record",
        alt: "At the engine assembly station someone taps “Record video” and records how the cover is fitted. Then the new process stands there with five steps.",
        title: "Record it once",
        body: "Whoever knows the task does it and explains it the way they would to a trainee. A chest or head mount keeps both hands free. Nobody has to write anything down.",
      },
      {
        scene: "check",
        alt: "Raban has split the video into five steps. The start of step 3 is moved a little and saved.",
        title: "Raban turns it into steps",
        body: "Raban watches the video and divides it up. If a start is off, you slide it to the right spot with your finger.",
      },
      {
        scene: "follow",
        alt: "At the workplace the video of step 2 plays. One tap on “Next” and step 3 plays.",
        title: "Follow it at the workplace",
        body: "The new colleague sees one step after another on the tablet, as often as needed. The explanation also comes in Polish, Romanian, Turkish, Croatian, Ukrainian and English.",
      },
    ],
    start: {
      title: "We start small",
      steps: [
        ["One conversation", "You tell us where things get stuck."],
        ["One process", "We record it together at your site."],
        ["Your daily work", "Your people work with it and say whether it helps."],
      ],
      price: "The test is free. We only talk about a price once Raban helps you in daily work.",
    },
    team: {
      title: "You talk to us directly",
      body: "We are Simon Waiß and Johannes Koch, and we build Raban at the Bildungscampus in Heilbronn. In early 2027 we start with three manufacturing pilot companies in Baden-Württemberg.",
      people: ["Simon Waiß", "Johannes Koch"],
    },
    trust: {
      title: "What your people and your works council will ask",
    },
    faq: [
      {
        q: "Are employees filmed all the time?",
        a: "No. A process is recorded once and voluntarily. No camera runs during normal work. Raban is not used to monitor staff.",
      },
      {
        q: "Who owns the videos?",
        a: "You do. You can download everything yourself as a ZIP at any time.",
      },
      {
        q: "Where is the data stored?",
        a: "On servers in Frankfurt. Which AI services run where, we disclose before you start.",
      },
      {
        q: "What do we need for it?",
        a: "A chest or head mount for recording. At the workplace, a tablet or a computer with a browser is enough. Nothing is installed.",
      },
      {
        q: "How is this different from videos on a shared drive?",
        a: "A video on a drive has to be found and scrubbed through. In Raban it sits at its station and is split into steps.",
      },
    ],
    close: "Where do things get stuck for you?",
  },
} as const;

/** The home page in Markdown, section by section as on the page; the film
 *  and the drawn windows stand as what they show. */
export function markdown(locale: Locale): string {
  const t = T[locale];
  return blocks(
    `# ${t.lede.replace(/\n/g, " ")}`,
    t.deck,
    link(t.cta, "/contact"),
    ...t.film.tasks.map((task) => `**${task.name}:** *${task.label}*`),
    t.film.other,
    `## ${t.why.display.replace("\n", " ")}`,
    list(t.why.cases.map(([label, text]) => `**${label}:** ${text}`)),
    `## ${t.how}`,
    ...t.rows.map((row) => blocks(`### ${row.title}`, row.body, `*${row.alt}*`)),
    link(t.guide, "/arbeitsanweisung-aus-video"),
    `## ${t.start.title}`,
    list(t.start.steps.map(([label, text]) => `**${label}:** ${text}`)),
    t.start.price,
    `## ${t.team.title}`,
    t.team.body,
    `## ${t.trust.title}`,
    ...t.faq.map(({ q, a }) => blocks(`### ${q}`, a)),
    `## ${t.close}`,
    link(t.cta, "/contact"),
  );
}
