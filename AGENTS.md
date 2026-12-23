# Raban website

Dieses Repo ist die oeffentliche Website von **Raban** (Domain raban.ai).

Der Kontext des Startups — Positionierung, Angebot, ICP, Branding, Sprachregeln —
liegt NICHT hier, sondern im Wissens-Repo `rabaninc/legacy` (Ordner `~/Raban`, in der Landkarte „wissen“;
zugleich Obsidian-Vault). Landkarte aller Repos: AGENTS.md im Firmen-Repo rabaninc.
Wer hier Text schreibt, holt sich die Substanz von dort: `Kontext/Positionierung.md`,
`Kontext/Angebot.md`, `Kontext/Branding.md`. Dessen Regeln gelten auch hier,
besonders **„Belegt oder geraten"** und **„Nichts geht ohne Gruender-Freigabe nach
aussen"**: Diese Seite ist Aussenkommunikation, jeder Satz darauf braucht eine
Freigabe.

**Dieses Repo ist oeffentlich.** Keine Kundendaten, keine Zugangsdaten, keine
internen Ueberlegungen im Code oder in Kommentaren.

## Stand

Der Code stammt aus einem frueheren eigenen Projekt der Gruender (privates
Repo, hier bewusst nicht verlinkt): die
Gestaltungssprache, die Navigationsleiste, die Fusszeile, der Hell-Dunkel-Schalter
und das Seitenraster. **Nicht übernommen** wurden
Anmeldung/Konten, die `/backdoor`-Oberfläche und sämtliche personenbezogenen
Daten. Seit dem 29.09.2026 trägt die Navbar rechts „Anmelden" („Sign in"), als Text wie die anderen, ebenso die Fußkarte in der Spalte
„Raban" — nur ein Link auf
`https://app.raban.ai`, dessen Anmeldung dort liegt; die Website selbst hat
weiter keine Konten.

**Schutzregeln für den Browser (Simon, 22.10.2026).** Jede Antwort trägt die
Header aus `SECURITY_HEADERS` in `next.config.ts` (keine fremde Seite darf uns
einbetten, außer defaultguy.com: Johannes' eigene Seite zeigt raban.ai dort im
alten Rechner, 21.11.2026; deshalb nennt `frame-ancestors` diese eine Domain,
und `X-Frame-Options` gibt es nicht mehr, weil es nur alles oder nichts kann,
nosniff, Referrer-Policy, keine Kamera, kein Mikrofon, kein Standort
im Browser), und „X-Powered-By: Next.js“ ist aus. Eine Skript-Regel (volle CSP)
gibt es bewusst nicht; wer eine einbaut, prüft vorher Film und Fenster-Szenen.
Soll raban.ai selbst irgendwo eingebettet werden (iframe) oder braucht die
Seite Browser-Standort, Kamera oder Mikrofon, müssen die Regeln dort
angepasst werden, sonst blockiert der Browser es.

**Abhängigkeiten ohne offene Meldungen (Johannes, 22.11.2026).** `npm audit` meldet nichts.

**Texte und Grafiken (Umbau 22.12.2026, Simon).** Die Seite spricht zu Geschäftsführern und Betriebsleitern in der
Fertigung und sagt **„Sie“**, auf jeder Seite. Startseite: Leitsatz „Einmal zeigen. Jeder kann es nachmachen.“, ein
Satz, ein Knopf; darunter drei stumme Filme zum Umschalten (Montieren, Blech biegen, Maschine einrichten; Simon, 23.12.2026) mit
antippbarer Schrittleiste (`app/components/home/schritt-film.tsx`, `public/start/`, Clips von Pexels und Mixkit, freie
Lizenz, Quellen im Kopf der Datei). Die Beispiele heißen nach der Tätigkeit, nie nach der Branche, damit sich niemand
ausgeschlossen fühlt; deshalb heißt es auch „am Arbeitsplatz“, nicht „an der Maschine“; „Einer kann es. Und wenn er
fehlt?“ mit drei Fällen; die App in drei gezeichneten Fenstern (`app/components/home/window/`), dieselbe Aufgabe wie
im ersten Film; wie wir anfangen (Test kostenlos, kein Preis); wer wir sind; fünf Fragen zu Videos, Daten und Betriebsrat.
`/about`: Auszeichnung mit Karte und Fotos, Team; kein Pitch Deck (Simon, 22.12.2026). `/contact`: eine Zeile, die Adresse, was nach dem Schreiben passiert. Namen und
Erkennbares zu Pilotbetrieben stehen nie auf der Seite. Sprachen der App nur nennen, wenn es sie in der App gibt.
Das `Placeholder`-Bauteil bleibt für offene Stellen; vor jedem Livegang muss `grep -rn "<Placeholder" app` leer
zurückkommen.

**Die Seite ist live** (raban.ai seit 26.08.2026). Impressum und Datenschutz
sind ausgefüllt: Anbieter und Verantwortlicher ist seit 01.10.2026 die Raban GbR
(Simon Waiß und Johannes Koch) mit Postanschrift in Heilbronn (§ 5 DDG, seit 22.12.2026; die Texte stehen
in `app/(public)/legal/copy.tsx` und
`app/(public)/privacy/copy.tsx`). **Kontaktadresse ist `humans@raban.ai`** (seit 18.09.2026, vorher `kontakt@raban.ai`) — auf der
Kontaktseite, im Impressum und in der Datenschutzerklärung; das Postfach existiert und empfängt Post ✅
(Johannes' Stand, 18.09.2026). **Die Datenschutzerklärung nennt, was mit Mails geschieht** (iCloud Mail, Gmail, Claude) und was beim
Besuch gespeichert wird (Vercel, ein Sprach-Cookie). Ändert sich ein Dienst, ändert sich der Abschnitt mit.
Das Favicon ist bewusst dasselbe Zeichen wie im Vorprojekt.
**Safari erkennt keine Telefonnummern** (seit 15.10.2026, `formatDetection` in `app/layout.tsx`): Sonst machte iOS
die Charge „26-0917-3“ im App-Fenster vor React zum `tel:`-Link, ein Hydration-Fehler; die echte Nummer im Impressum
ist selbst als `tel:`-Link gesetzt, eine neue echte Nummer braucht das auch.

**Agenten-Ansicht (30.09.2026, nach cdata.com):** Jede Seite gibt es auch
als Markdown. Ein Agent, der `Accept: text/markdown` schickt, bekommt es an
der Adresse der Seite selbst; dazu die `.md`-Zwillinge (`/index.md`,
`/about.md`, …), `/llms.txt` und `/llms-full.txt` (Umleitungen und
`Link`-Header in `next.config.ts`, Route in `app/md/`). Der Schalter
„Ansicht: Mensch | Agent" in der Fußkarte, unter der Sprache, zeigt einem
Menschen genau diesen Text an Stelle der Seite, mit Kopierknopf
(`app/components/agent-view.tsx`, `view-flip.tsx`); die Wahl gilt beim
Weiterklicken und ist nach einem Neuladen weg — kein Cookie, nichts
gespeichert, die Datenschutzerklärung bleibt richtig. **Die Texte jeder
Seite stehen seitdem in `copy.ts(x)` neben ihrer `page.tsx`** (Startseite:
`app/(public)/copy.ts`, Linkvorschau: `app/preview.ts`); dieselbe Datei
schreibt daraus das Markdown, beides kann also nicht auseinanderlaufen. Wer
einen Text ändert, ändert ihn dort; eine neue Seite kommt in
`app/md/pages.ts`. Die gezeichneten App-Fenster stehen im Markdown als ihr
Alt-Text (es gibt kein Bild, auf das man verlinken könnte).

**Sprache (Simon, 23.12.2026):** Aus Deutschland, Österreich, der Schweiz und Liechtenstein erscheint die Seite immer
auf Deutsch, auch wenn der Browser Englisch meldet; von anderswo entscheidet der Browser (`utils/locale-server.ts`,
Land aus Vercels Kopfzeile `x-vercel-ip-country`, nicht gespeichert, steht in der Datenschutzerklärung). Der Wechsel
steht als Wort („English“ / „Deutsch“) ganz rechts in der Navbar, auch am Handy immer sichtbar, dazu der Schalter in
der Fußkarte. Die eigene Wahl gewinnt und gilt ein Jahr (Cookie).

**Gefunden werden (Simon, 23.12.2026):** Suchmaschinen und KI-Assistenten nennen Seiten, deren Titel, erster Absatz
und Überschriften die Frage der Leute in deren Worten beantworten (Studie arXiv 2610.15033, Oktober 2026; Extradateien,
FAQ-Blöcke und schema.org bringen dort nichts Messbares, Googles Leitfaden vom 02.12.2026 sagt dasselbe). Deshalb sagt
die Startseite in Titel, Beschreibung und erstem Absatz „Arbeitsanweisung“, und `/arbeitsanweisung-aus-video`
beantwortet genau eine Frage. Weitere solche Seiten nur, wenn wir dazu etwas Eigenes wissen, nie eine Seite je
Suchwort. Was dort über Raban steht, muss die App heute können. Titel, Beschreibung und feste Adresse jeder Seite kommen
aus `metadataAt` in `app/md/pages.ts`; die Sitemap liest dieselbe Liste. Programme, die eine Seite lesen, bekommen immer
Deutsch (`utils/locale-server.ts`), sonst läge bei ihnen die englische Fassung.

**Titel und falsche Adressen (03.10.2026):** Jede Seite trägt im Tab und in
Suchergebnissen ihren eigenen Titel, denselben wie im Markdown („Raban - Über
uns“ …; Startseite und Anleitung tragen eigene Suchtitel, geteilte Links zeigen weiter „Raban - Wissen was bleibt“; `titleAt` in
`app/md/pages.ts`). Eine falsche Adresse
zeigt „Seite nicht gefunden.“ mit einem Link zur Startseite im selben Rahmen
wie jede Seite, mit Fußkarte und Schaltern (`app/not-found.tsx` legt das
Layout von `(public)` darum), und die Navbar nennt nur Seiten, die es gibt.
`app/favicon.ico` ist das Zeichen aus `icon.svg` in 16, 32 und 48 px.

## Git

Beim Start der Session `git pull --rebase`. Jeder Push auf `main` geht auf Vercel live; das ändert nichts an der
Gründer-Freigabe für Inhalte, die auf raban.ai erscheinen.

**Direkt auf `main` (03.10.2026).** Die Website ist Johannes' Arbeitsfeld. Bittet er um eine Änderung, ist das seine
Freigabe: Die Session baut, prüft, committet und pusht auf `main`, ohne Zweig, ohne Pull Request und ohne Rückfrage;
Johannes sieht es live und sagt, was weiter soll. Der Push auf `main` ist hier das Ausrollen, seine Bitte gibt es frei.
Über einen Zweig mit Vercel-Vorschau läuft nur, was Johannes erst ansehen will, bevor es live geht (etwa Varianten zum
Auswählen); auf `main` kommt es, sobald er Ja sagt.

**Mehrere Sessions im selben Ordner (03.10.2026).** Hier arbeiten oft mehrere Sessions zugleich, auch in denselben
Dateien (etwa `app/globals.css`). Abweichend vom gemeinsamen Block lässt eine Session eine Datei, die eine andere
Session schon geändert hat, nicht aus: Sie ändert ihre eigenen Stellen und stagt nur diese (`git apply --cached` mit
ihrem Teil des Diffs), nie fremde. Fallen ihre Änderungen in dieselben Zeilen wie fremde, lässt sie die Datei aus und
nennt das im Bericht.

## Gestaltung

Seitenaufbau, Folien, Farben, Schrift, Fenster und Karten stehen in `.claude/rules/design.md` (Abschnitt
„Gestaltungssprache“, bis 01.10.2026 hier). Claude Code lädt die Datei bei Arbeit an `app/`; andere Agenten lesen sie
vor der ersten Änderung dort. Neue Gestaltungsregeln kommen ebenfalls dorthin.

<!-- gemeinsam:anfang — Quelle: rabaninc/werkzeug/regeln-gemeinsam.md, hier nicht ändern, verteilen mit werkzeug/regeln-verteilen.sh -->
## Gemeinsame Regeln aller Raban-Repos (für Simon, Johannes und jeden Agenten)

**Wo eine Regel steht.** Jede Regel an genau einer Stelle: gemeinsam in diesem Block; Repo-Eigenes in der AGENTS.md; der
Ablauf einer Aufgabe im Abschnitt „Stolperfallen“ ihres Skills (fehlt er, anlegen) oder in `.claude/rules/`; was nur für
den Rechner oder das Gespräch eines Gründers gilt, in dessen persönlichen Dateien. `CLAUDE.md` enthält nur `@AGENTS.md`.
Das Gedächtnis eines Agenten hält nur Tatsachen, keine Regeln und keine Entscheidungen.

**Drei Dateiarten.** Jede Arbeitsdatei (alles außer Regeln und Skripten) ist genau eine; ihre erste Zeile nennt die Art.
- **Stand:** was jetzt gilt und ansteht. Wird überschrieben, nie fortgeschrieben; höchstens 8.000 Zeichen, die README
  eines Themenordners höchstens 25 Zeilen; Erledigtes fliegt raus. Grund: Jede Session soll ihn mit einem Blick erfassen.
- **Buch:** je Sache eine Zeile, oben ein kurzer Auszug „Was gilt“. Neues zu einer Sache überschreibt deren Zeile.
- **Verlauf:** Aufträge, Berichte, Protokolle, Ausroll-Log, Abnahme-Einträge. Wächst nur durch Anhängen oder bleibt
  unverändert; nach Abschluss per `git mv` ins Archiv, nie löschen.
- **Neueres ersetzt Älteres:** Gilt zu einer Sache etwas Neues (Entscheidung, Fakt, Regel), wird die alte Fassung
  überschrieben, nicht ergänzt; der Verlauf steht in Git. Ist unklar, ob es ersetzt: die Gründer fragen.
- **Nach dem Zusammenführen** kommen Auftrag und Rückbericht ins Archiv, offene Funde vorher in die offene Liste des
  Repos. **Wer verschiebt,** zieht die Verweise in allen Repos der Landkarte (AGENTS.md in rabaninc) nach (grep), nur
  nicht in Verlaufsdateien; die alten Pfade stehen in der README des Archivs.

**Git.** Am Start den Stand holen (Befehl in der Repo-AGENTS.md). Vor jeder Änderung `git status --porcelain <datei>`:
ist sie schon geändert (fremde Session), auslassen und im Bericht nennen. Nur eigene Pfade stagen (nie `git add -A`).
Die Stand-Zeile ändert sich im selben Commit wie die Arbeit. Deutsch committen, am Ende pushen (freigegeben, wenn Tests
grün sind oder es keine gibt), nie `--no-verify`. Uncommittetes beim Aufhören im Stand des Repos vermerken (hat es
keinen: in dem von rabaninc). **Zweige:** eigener Zweig, Pull Request, grüner Lauf, Merge-Commit (kein Squash, kein
Rebase: `gh pr merge <nr> --merge`), danach Zweig und Bauplatz weg; ob Kleines direkt auf `main` darf, sagt die AGENTS.md.

**Stopps.** Anhalten und einen Gründer fragen nur vor: Ausrollen auf den Server, Änderungen an der echten Datenbank, Geld
ausgeben (außer Wegwerf-Testservern im Hetzner-Projekt `raban-test`), Konten und Anmeldungen, Zerstörerischem außerhalb
des eigenen Zweigs. Nichts geht ohne Freigabe eines Gründers nach außen (Mails, Posts, Angebote, Texte auf raban.ai,
Ansprache von Kunden); Mails verschickt ein Gründer selbst. Sonst ohne Rückfrage weitermachen, bis der Auftrag fertig
ist; Zwischenstände stehen in derselben Nachricht wie der nächste Schritt, Zweifel im Bericht statt als Frage.

**Bauen und Helfer.** Kleine Aufträge baut die Session selbst, mit passenden Tests nach jedem Schritt. Große (ab etwa
fünf Punkten oder absehbar über 300.000 Tokens) orchestriert sie: jeder Punkt nacheinander an einen frischen Helfer mit
Ziel, „fertig heißt …“ samt Testbefehl, erlaubten Dateien und Stopps, die Liste in einer Datei; parallel nur bei
getrennten Dateien. Am Ende genau eine Prüfung; sonst Helfer nur zum breiten Suchen und Lesen. Modell: Opus, wenn Urteil
nötig ist (Bauen, Recherche, Prüfen), Sonnet oder Haiku für Einfaches, nie Fable. Rückbericht höchstens 15 Zeilen
(Blockiert zuerst, dann Geändert / Nachweis / Nicht bestätigt, Tokenverbrauch; Prüfer 25). Ein Bericht ist kein Beweis: Die Session
sieht den Diff an und lässt die Tests selbst laufen, bevor sie abhakt.

**Belege in Dateien.** Jede Tatsachenbehauptung, auf der eine Entscheidung ruht, trägt eine Marke: ✅ belegt (mit Stelle:
Datei, URL mit Datum oder Befehl), 🟡 ungeprüft (wurde gesucht, steht dabei wo), ❌ widerlegt. Unmarkiert heißt geprüft; erfundene Belege sind der
schwerste Fehler. **Kundeninhalte** (Verträge, Mails, Personennamen beim Kunden, Kunden-Entscheidungen, Rollenspiele mit
Kundenfiguren) liegen nur unter `kunden/<kunde>/` im Firmen-Repo rabaninc; rohe Serverprotokolle eines Kunden kommen in
keine Agenten-Sitzung (IP-Adressen sind Personendaten). **Durchsetzung:** `werkzeug/ordnung-pruefen.sh` im Firmen-Repo
rabaninc meldet Verstöße beim Start, ein Git-Haken vor dem Commit sperrt neue.
<!-- gemeinsam:ende -->
