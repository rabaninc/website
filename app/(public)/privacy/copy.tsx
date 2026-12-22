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
          E-Mail: humans@raban.ai
        </p>
      ),
      en: (
        <p>
          Raban GbR, represented by Simon Waiß and Johannes Koch, Sülmermühlstraße 20,
          74072 Heilbronn, Germany.
          <br />
          Email: humans@raban.ai
        </p>
      ),
    },
  },
  {
    id: "what-we-process",
    title: { de: "Was wir verarbeiten und warum", en: "What we process and why" },
    body: {
      de: (
        <>
          <p>
            Rufen Sie diese Website auf, verarbeiten wir die technischen Daten, die zum Ausliefern der Seite nötig sind. Rechtsgrundlage ist unser berechtigtes Interesse an einer funktionierenden und sicheren Website (Art. 6 Abs. 1 lit. f DSGVO).
          </p>
          <p>
            Schreiben Sie uns, verarbeiten wir Ihre Nachricht und Ihre Kontaktdaten, um zu antworten. Rechtsgrundlage ist die Anbahnung oder Erfüllung eines Vertrags mit Ihnen (Art. 6 Abs. 1 lit. b DSGVO), sonst unser berechtigtes Interesse an der Beantwortung (lit. f). Wir löschen die Nachricht, sobald wir sie nicht mehr brauchen und keine gesetzliche Frist die Aufbewahrung verlangt.
          </p>
          <p>
            Wir betreiben keine Analyse, keine Tracking-Skripte und keine Werbe-Cookies.
          </p>
        </>
      ),
      en: (
        <>
          <p>
            When you visit this site, we process the technical data needed to serve the page. The legal basis is our legitimate interest in a working and secure website (Art. 6 (1) (f) GDPR).
          </p>
          <p>
            When you write to us, we process your message and your contact details in order to reply. The legal basis is taking steps towards or performing a contract with you (Art. 6 (1) (b) GDPR), otherwise our legitimate interest in answering you (point (f)). We delete the message once we no longer need it and no statutory period requires us to keep it.
          </p>
          <p>
            We run no analytics, no tracking scripts, and no advertising cookies.
          </p>
        </>
      ),
    },
  },
  // One hour is the Hobby plan's runtime log retention, which is what this
  // project runs on (vercel.com/docs/logs/runtime, read 28.08.2026). Pro keeps
  // logs for a day and Enterprise for three, so an upgrade makes this sentence
  // wrong — change it with the plan.
  {
    id: "server-logs",
    title: { de: "Server-Logs", en: "Server logs" },
    body: {
      de: (
        <p>
          Das Ausliefern einer Seite hinterlässt einen Eintrag in den Logs
          unseres Hosting-Anbieters: die aufgerufene Seite, den Zeitpunkt, den
          HTTP-Status, den User-Agent des Browsers und die Region, die die
          Anfrage bearbeitet hat. Vercel löscht diese Einträge nach einer
          Stunde. Wir kopieren sie nirgendwohin und erstellen daraus kein Profil
          von Ihnen.
        </p>
      ),
      en: (
        <p>
          Serving a page leaves an entry in our hosting provider’s logs: the
          page requested, the time, the HTTP status, the browser’s user agent,
          and the region that handled it. Vercel deletes these after one hour.
          We do not copy them anywhere else, and we do not use them to build a
          profile of you.
        </p>
      ),
    },
  },
  // The language switch in the footer writes ONE cookie (LOCALE_COOKIE in
  // utils/locale.ts): "de" or "en", one year, nothing else. It is set only
  // when the visitor uses the switch, and it is what the server reads to
  // render the chosen language — strictly necessary, so no consent banner.
  // Nothing else is stored: the view switch under it (Mensch | Agent) lives in
  // the page's memory only. (The light/dark sentence went with the dark theme,
  // 2026-10-01; the theme itself was removed 2026-09-06.)
  {
    id: "cookies",
    title: { de: "Cookies", en: "Cookies" },
    body: {
      de: (
        <p>
          Diese Website setzt ein einziges Cookie: Ihre Sprachwahl, sobald Sie
          den Schalter in der Fußzeile benutzen. Es enthält nur „de“ oder „en“,
          bleibt ein Jahr gespeichert und ist nötig, um die Seite in der von
          Ihnen gewählten Sprache anzuzeigen (§ 25 Abs. 2 TDDDG).
        </p>
      ),
      en: (
        <p>
          This site sets a single cookie: your language choice, once you use
          the switch in the footer. It holds only “de” or “en”, is kept for one
          year, and is needed to show the site in the language you chose
          (§ 25 (2) TDDDG).
        </p>
      ),
    },
  },
  // Mail to humans@raban.ai lands in iCloud Mail, provided in the EU by Apple
  // Distribution International Ltd., Cork (apple.com/legal/internet-services/icloud,
  // revised 14.09.2026, read 03.10.2026). Only iCloud since 03.10.2026: Migadu is
  // retired, Google Workspace is off the table, Microsoft 365 may come later —
  // when the mailbox moves, this section and "transfers" change with it.
  // Copies in Gmail and Claude added 22.12.2026 (policies.google.com/privacy and
  // /frameworks, anthropic.com/legal/privacy of 10.12.2026, read that day).
  {
    id: "recipients",
    title: { de: "Empfänger", en: "Recipients" },
    body: {
      de: (
        <>
          <p>
            Vercel Inc., unser Hosting-Anbieter, verarbeitet die Anfragen, um diese Website zu betreiben.
          </p>
          <p>
            Schreiben Sie uns eine E-Mail, liegt sie in unserem Postfach bei iCloud Mail, einem Dienst der Apple Distribution International Ltd. (Cork, Irland). Ein Teil unserer E-Mails wird zusätzlich in ein Postfach bei Gmail kopiert, einem Dienst der Google Ireland Limited (Dublin, Irland).
          </p>
          <p>
            Zum Lesen, Sortieren und Beantworten von E-Mails nutzen wir den KI-Assistenten Claude der Anthropic Ireland, Limited (Dublin, Irland). Er verarbeitet dabei den Inhalt Ihrer Nachricht.
          </p>
        </>
      ),
      en: (
        <>
          <p>
            Vercel Inc., our hosting provider, processes requests to run this site.
          </p>
          <p>
            If you email us, your message is kept in our mailbox at iCloud Mail, a service of Apple Distribution International Ltd. (Cork, Ireland). Some of our emails are also copied to a mailbox at Gmail, a service of Google Ireland Limited (Dublin, Ireland).
          </p>
          <p>
            We use the AI assistant Claude by Anthropic Ireland, Limited (Dublin, Ireland) to read, sort and answer emails. In doing so it processes the content of your message.
          </p>
        </>
      ),
    },
  },
  // vercel.json pins the function region to fra1 (Frankfurt). Without it Vercel
  // defaults to iad1, Washington D.C. (vercel.com/docs/regions, "Compute
  // defaults", read 28.08.2026) — and the pages are dynamic, because they
  // read the visitor's language, so they would have run there. Change that region and this
  // section has to change with it. Apple's own privacy policy (updated
  // 30.07.2025, read 03.10.2026) bases its transfers out of the EEA on standard
  // contractual clauses; the iCloud terms name no storage location.
  {
    id: "transfers",
    title: { de: "Datenübermittlung in Drittländer", en: "International data transfers" },
    body: {
      de: (
        <>
          <p>
            Der serverseitige Code dieser Website läuft in Frankfurt am Main, sodass Anfragen innerhalb der EU verarbeitet werden. Vercel ist ein US-Unternehmen; für jeden Zugriff von außerhalb der EU stützen wir uns auf die Standardvertragsklauseln der Europäischen Kommission.
          </p>
          <p>
            Apple, Google und Anthropic können E-Mails auch außerhalb der EU verarbeiten, vor allem in den USA. Apple und Anthropic stützen das auf Standardvertragsklauseln, Google auf das EU-US Data Privacy Framework und auf Standardvertragsklauseln.
          </p>
        </>
      ),
      en: (
        <>
          <p>
            This site’s server-side code runs in Frankfurt, Germany, so requests are processed inside the EU. Vercel is a US company, and for any access from outside the EU we rely on the European Commission’s standard contractual clauses.
          </p>
          <p>
            Apple, Google and Anthropic may also process emails outside the EU, above all in the USA. Apple and Anthropic base this on standard contractual clauses, Google on the EU-US Data Privacy Framework and on standard contractual clauses.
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
