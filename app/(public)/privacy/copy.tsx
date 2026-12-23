import type { Locale } from "@/utils/locale";
import { blocks, fromReact } from "@/utils/markdown";

// One list feeds both the sticky index and the headings, so the order and the
// numbering can't drift. Each entry carries its title and body as a `de`/`en`
// pair under ONE id — the ids are the anchors the index, the navbar's phone
// bar and shared links point at, so they stay the same in both languages.
//
// A privacy policy has to describe what THIS site actually does — nothing here
// is carried over from another site, because a policy that describes someone
// else's data handling is worse than none. Sections that only existed for the
// other site's features (account login, AI voice interviews) are deliberately
// not here; add sections as the site grows features that need them. What Art. 13
// GDPR asks for stays: controller, purposes with their legal basis, how long,
// recipients, transfers, rights and the complaint.
type Entry = {
  id: string;
  title: Record<Locale, string>;
  body: Record<Locale, React.ReactNode>;
};

// „Datenschutz“, as the navbar and the footer call the page: „Datenschutzerklärung“
// is one word too wide for a phone at title size (Johannes, 2026-10-02, over
// breaking it or setting it smaller than „Impressum“).
export const H1: Record<Locale, string> = { de: "Datenschutz", en: "Privacy policy" };
export const INDEX_LABEL: Record<Locale, string> = { de: "Auf dieser Seite", en: "On this page" };

export const ENTRIES: Entry[] = [
  {
    id: "controller",
    title: { de: "Verantwortlicher", en: "Controller" },
    body: {
      de: (
        <p>
          Raban GbR, vertreten durch Simon Waiß und Johannes Koch, Sülmermühlstraße 20,
          74072 Heilbronn, Deutschland.
          <br />
          E-Mail: <a href="mailto:humans@raban.ai">humans@raban.ai</a>
        </p>
      ),
      en: (
        <p>
          Raban GbR, represented by Simon Waiß and Johannes Koch, Sülmermühlstraße 20,
          74072 Heilbronn, Germany.
          <br />
          Email: <a href="mailto:humans@raban.ai">humans@raban.ai</a>
        </p>
      ),
    },
  },
  // Hosting: Vercel, functions pinned to fra1 (Frankfurt) in vercel.json. One hour
  // is the Hobby plan's runtime log retention (vercel.com/docs/logs/runtime, read
  // 28.08.2026); Pro keeps a day, Enterprise three. Change either and this
  // section changes with it. The one cookie is LOCALE_COOKIE (utils/locale.ts),
  // set only by the language switch: strictly necessary, so no consent banner.
  {
    id: "website",
    title: { de: "Besuch dieser Website", en: "Visiting this website" },
    body: {
      de: (
        <>
          <p>
            Unser Hosting-Anbieter Vercel Inc. (USA) liefert die Seiten von Frankfurt am Main aus. Dabei speichert er für eine Stunde die aufgerufene Seite, den Zeitpunkt, den HTTP-Status, den Browser und die Region. Für Zugriffe aus den USA gelten die Standardvertragsklauseln der EU. Rechtsgrundlage ist unser berechtigtes Interesse an einer funktionierenden und sicheren Website (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p>
            Wir nutzen keine Analyse, kein Tracking und keine Werbung. Damit die Seite in einer passenden Sprache erscheint, lesen wir beim Aufruf das Land, aus dem Sie zugreifen, und die Spracheinstellung Ihres Browsers; wir speichern beides nicht. Nur wenn Sie die Sprache wechseln, merkt sich ein Cookie diese Wahl für ein Jahr (§ 25 Abs. 2 TDDDG).
          </p>
        </>
      ),
      en: (
        <>
          <p>
            Our hosting provider Vercel Inc. (USA) serves the pages from Frankfurt, Germany. For one hour it stores the page requested, the time, the HTTP status, the browser and the region. The EU’s standard contractual clauses apply to any access from the USA. The legal basis is our legitimate interest in a working and secure website (Art. 6 (1) (f) GDPR).
          </p>
          <p>
            We use no analytics, no tracking and no advertising. To show the page in a suitable language, we read the country you are visiting from and your browser’s language setting when the page loads; we store neither. Only if you switch the language does a cookie remember that choice for one year (§ 25 (2) TDDDG).
          </p>
        </>
      ),
    },
  },
  // Mail to humans@raban.ai lands in iCloud Mail (Apple Distribution
  // International Ltd., Cork); copies in Gmail; Claude reads and drafts. Sources
  // read 03.10. and 22.12.2026: apple.com/legal/internet-services/icloud,
  // policies.google.com/privacy and /frameworks, anthropic.com/legal/privacy.
  // When a mailbox or tool changes, this section changes with it.
  {
    id: "email",
    title: { de: "Wenn Sie uns schreiben", en: "When you write to us" },
    body: {
      de: (
        <>
          <p>
            Wir verarbeiten Ihre Nachricht und Ihre Kontaktdaten, um zu antworten. Rechtsgrundlage ist die Anbahnung oder Erfüllung eines Vertrags mit Ihnen (Art. 6 Abs. 1 lit. b DSGVO), sonst unser berechtigtes Interesse an der Beantwortung (lit. f). Wir löschen die Nachricht, sobald wir sie nicht mehr brauchen und keine gesetzliche Frist die Aufbewahrung verlangt.
          </p>
          <p>
            Dafür nutzen wir iCloud Mail (Apple Distribution International Ltd., Irland), Gmail (Google Ireland Limited, Irland) und den KI-Assistenten Claude (Anthropic Ireland, Limited, Irland), der uns beim Lesen, Sortieren und Beantworten hilft. Diese Anbieter können Daten auch außerhalb der EU verarbeiten, vor allem in den USA. Grundlage dafür sind Standardvertragsklauseln, bei Google auch das EU-US Data Privacy Framework.
          </p>
        </>
      ),
      en: (
        <>
          <p>
            We process your message and your contact details in order to reply. The legal basis is taking steps towards or performing a contract with you (Art. 6 (1) (b) GDPR), otherwise our legitimate interest in answering you (point (f)). We delete the message once we no longer need it and no statutory period requires us to keep it.
          </p>
          <p>
            For this we use iCloud Mail (Apple Distribution International Ltd., Ireland), Gmail (Google Ireland Limited, Ireland) and the AI assistant Claude (Anthropic Ireland, Limited, Ireland), which helps us read, sort and answer. These providers may also process data outside the EU, above all in the USA. This is based on standard contractual clauses and, for Google, also on the EU-US Data Privacy Framework.
          </p>
        </>
      ),
    },
  },
  {
    id: "your-rights",
    title: { de: "Ihre Rechte", en: "Your rights" },
    body: {
      de: (
        <>
          <p>
            Sie können Auskunft über die Daten verlangen, die wir über Sie gespeichert haben, sie berichtigen oder löschen lassen, eine Kopie erhalten und die Verarbeitung einschränken lassen. Einer Verarbeitung auf Grundlage berechtigter Interessen können Sie widersprechen. Schreiben Sie uns dafür an humans@raban.ai.
          </p>
          <p>
            Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel an Ihrem Wohnort oder Arbeitsplatz.
          </p>
        </>
      ),
      en: (
        <>
          <p>
            You can ask to see the data we hold on you, have it corrected or deleted, get a copy of it, and have its processing restricted. You can object to processing based on legitimate interests. Write to humans@raban.ai to use any of these rights.
          </p>
          <p>
            You can also complain to a data protection supervisory authority, for example where you live or work.
          </p>
        </>
      ),
    },
  },
];

/** /privacy in Markdown: the title and every section with
 *  its number, as the page numbers them. */
export function markdown(locale: Locale): string {
  return blocks(
    `# ${H1[locale]}`,
    ...ENTRIES.map((entry, i) => blocks(`## ${i + 1}. ${entry.title[locale]}`, fromReact(entry.body[locale]))),
  );
}
