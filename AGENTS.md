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
und das Seitenraster, dazu der Globus. **Nicht übernommen** wurden
Anmeldung/Konten, die `/backdoor`-Oberfläche und sämtliche personenbezogenen
Daten. Seit dem 29.09.2026 trägt die Navbar rechts „Anmelden" („Sign in") als
letzten Punkt, als Text wie die anderen, ebenso die Fußkarte in der Spalte
„Raban" — nur ein Link auf
`https://app.raban.ai`, dessen Anmeldung dort liegt; die Website selbst hat
weiter keine Konten.

**Der Globus liest den Besucher-Standort.** `utils/visitor-geo.ts` holt das
LAND des Besuchers aus Vercels Edge-Headern — pro Anfrage, nichts gespeichert,
kein Cookie, nie auf Stadt-Ebene — und nennt es in der Sprache der Seite
(„Deutschland“, "Germany"; bis 03.10.2026 immer Englisch); ohne Header
(lokal) steht er auf Deutschland. Das macht die Startseite dynamisch (`ƒ` statt
statisch) und **muss in der Datenschutzerklärung stehen**: der Abschnitt
`globe-location` steht dort geschrieben. Wer den Globus entfernt,
entfernt auch den Abschnitt — und umgekehrt.

**Schutzregeln für den Browser (Simon, 22.10.2026).** Jede Antwort trägt die
Header aus `SECURITY_HEADERS` in `next.config.ts` (keine fremde Seite darf uns
einbetten, außer defaultguy.com: Johannes' eigene Seite zeigt raban.ai dort im
alten Rechner, 21.11.2026; deshalb nennt `frame-ancestors` diese eine Domain,
und `X-Frame-Options` gibt es nicht mehr, weil es nur alles oder nichts kann,
nosniff, Referrer-Policy, keine Kamera, kein Mikrofon, kein Standort
im Browser), und „X-Powered-By: Next.js“ ist aus. Eine Skript-Regel (volle CSP)
gibt es bewusst nicht; wer eine einbaut, prüft vorher Globus und Fenster-Szenen.
Soll raban.ai selbst irgendwo eingebettet werden (iframe) oder braucht die
Seite Browser-Standort, Kamera oder Mikrofon, müssen die Regeln dort
angepasst werden, sonst blockiert der Browser es.

**Abhängigkeiten ohne offene Meldungen (Johannes, 22.11.2026).** `npm audit` meldet nichts. Dafür steht in
`package.json` unter `overrides` `d3-color` auf `^3.1.0`: `react-simple-maps` 3.0.0 zieht über `d3-zoom` 2 noch
`d3-color` 2 mit einer gemeldeten Lücke, und `npm audit fix` kommt daran nicht vorbei. Der Globus nutzt den Zoom nicht
und zeichnet mit der neuen Fassung unverändert. Die Zeile kann weg, sobald `react-simple-maps` selbst `d3-zoom` 3 verlangt.

**Texte und Grafiken (Neubau 28.09.2026):** Die Startseite trägt die ganze
Seite, im Stil von typesafe.ai: oben der Globus-Hero (Aufbau wie
vorher: Leitsatz oben links (seit 10.12.2026 die Frage aus der Fertigung, „Wie haben wir das letztes Mal gemacht?“, darunter „Raban hat die Antwort: …“; vorher „Behält Wissen wenn Leute gehen.“, in git), Globus dahinter, kurzer Text unten rechts, darüber seit 10.12.2026 ein kleines Label „Im Campus Founders Incubator, Heilbronn“; seit
30.09.2026 auf Salbei, Schrift und Globus dunkel), darunter das Problem als eine große Aussage mit drei Punkten (seit
08.12.2026: Zeigen statt schreiben, an der Maschine, auch nachts),
dann die App in drei Zeilen wie auf x.ai/build, das macOS-Fenster im
Wechsel links und rechts, der Text daneben (seit 08.12.2026 passend zur
schlanken App, Johannes: „redo our actual website so it fits to our app“:
01 Aufnehmen, ein Erfahrener filmt die Aufgabe im Auftrag; 02 Prüfen, Raban
teilt das Video in Schritte, die Leitung schiebt nach und tippt „Geprüft“;
03 Nachmachen, an der Maschine läuft Schritt für Schritt nur das Video.
Seit 12.12.2026 wieder wie die App: oben im Fenster nur Name und „×“, das
Video oben mit der Leiste darauf, die Knöpfe darunter; beim Bearbeiten
links der Haken; kein „Erledigen“, kein „Fertig, weiter“; „Ablauf“ statt
„Prozess“ im deutschen Text.
Vorher fünf Zeilen mit Gespräch, Plan, Nachfragen, Formular und
angeschlossenen Systemen, in git; der Hero-Text darunter und die häufigen
Fragen sagen seitdem dasselbe, der Reißverschluss nennt Videos, Abläufe,
Schritte), die Preise als große
Zahlen (`#preise`; seit 29.09.2026 weder in Navbar noch Fußkarte verlinkt; seit 16.12.2026: `0 €` im Pilot, `1 Ablauf` als Aufwand, `Danach` offen und fair ohne vorweggenommenes Preismodell),
darunter, wem die Daten gehören (`#eure-daten`, seit 04.10.2026: „Euer Wissen
gehört euch.“ in Abschnittsgröße links, rechts ein Satz und „Pilot anfragen“,
das vorher die Preise schloss; darunter ein gezeichneter Reißverschluss, der
beim ersten Mal den Abschnitt anhält, während das Scrollen ihn schließt (wer
zurückscrollt, bevor er je ganz zu war, öffnet ihn wieder; einmal zu, bleibt
er zu, und die Seite scrollt normal an ihm vorbei, auch zurück; auf dem Handy
reicht er geschlossen bis an den rechten Rand der Spalte) —
`app/components/home/daten/`, Regel in `.claude/rules/design.md`; „holt ihr
euch jederzeit selbst heraus“ stimmt, weil die Leitung seitdem in der App unter
Einstellungen › Leitstelle › Export alles selbst als ZIP packt — vorher hieß es
„auf Wunsch“),
häufige Fragen (inkl. Brust-/Kopfhalterung für freie Hände und Klarstellung, dass keine dauerhafte Überwachung stattfindet)
und die Fußkarte. `/product` gibt es nicht mehr, es leitet auf die Startseite
um (`next.config.ts`). Die Fenster sind seit dem 30.09.2026 gezeichnet, keine
Bildschirmfotos mehr: die App als Code nachgebaut (grauer Boden wie die App im hellen Schema, seit 03.11.2026 `#F2F2F7`, vorher Salbei, mit den drei
Lichtern und dem Menü, weiße Karte darauf, wie in Buzz), in echter Größe der
App: ein 1280 × 800 großes Fenster, das Menü wie in der App
(280 px, ein Eintrag „Aufträge“), Schrift und Abstände wie in der App (die drei Lichter in Größe,
Lage und Farbe wie an einem echten macOS-Fenster gemessen, seit 01.10.2026 ohne den feinen
dunklen Rand des Systems, der verkleinert wie ein schwarzer Umriss wirkte), als Ganzes auf
die Breite
skaliert, damit alle
drei gleich groß sind und in der Sprache der Seite erscheinen; jede Szene
spielt einmal ab, wenn sie ins Bild kommt (`app/components/home/app-window.tsx`,
`app/components/home/window/`). Raban steht darin seit dem 15.11.2026 wie in der App als sein Zeichen: neunzehn
runde Punkte als Scheibe in der Farbe der Schrift, ohne Kachel, ohne Gesicht, einfarbig (`window/raban-sign.tsx`; die
Rechnung `window/raban-punkte.ts` ist die der App, kopiert; Regel in `.claude/rules/design.md`; am selben Tag zuerst
einen Tag lang als Ring aus acht Punkten). Es ersetzt die weiße Kugel mit den zwei Augen (11.10.–15.11.2026, in git),
die einer Figur eines größeren Hauses zu nah war (Johannes, 14.11.2026). Die Punkte bleiben am Platz, nur ihre Größe
wandert. Seit dem 08.12.2026 steht es an einer Stelle: in 01 denkt es (ein Zeiger aus großen Punkten kreist wie auf einem
Suchschirm), während Raban sich das Video ansieht (vorher hörte es in 01 zu und füllte in 04 ein Formular, in git). Endet die Szene, bleibt es stehen, wo es ist; für
Server, reduzierte Bewegung und eine Szene, die schon im Bild war, steht die letzte Form als Bild.
Die Inhalte sind erfunden (eine
Faltschachtel-Fertigung, Konto Johannes Koch in der Firma „Raban“); zwei
echte Fotos stehen seit dem 08.12.2026 als Standbilder der Videos (Kacheln in 01, das Video in 02 und 03; die
Bedienung liegt wie in der App weiß auf dem schwarzen Video, Tokens `--app-video`, `--app-video-ink`) (`public/fenster/`, aus freien Bildarchiven geholt und zugeschnitten von
`werkzeuge/fenster-fotos/zuschneiden.py`, Quellen und Lizenz dort; fremde Marken weichgezeichnet). `/about` öffnet seit dem 06.10.2026 mit der AI-Start-Auszeichnung vom 02.09.2026 (Karte von Deutschland mit Heilbronn in `app/components/pitch/karte.tsx`, drei Fotos aus Heilbronn in `app/components/pitch/fotos.tsx`, seit 16.12.2026 darunter der aktuelle Stand Campus Founders Incubator Batch 6 in Heilbronn) und zeigt danach den Team-Abschnitt (`app/components/pitch/team.tsx`: Simon Waiß links, Johannes Koch rechts, flache quadratische LinkedIn-Porträts ohne Klammerecken, Name, „Co-Founder“, Studium, Universität und „LinkedIn ↗“). Darunter liegt seit dem 16.12.2026 das ursprüngliche September-Pitch-Deck (`app/components/pitch/archiv.tsx`, `slide-stack.tsx` und `public/pitch/`) als standardmäßig eingeklapptes historisches Archiv (02.09.2026) mit deutlichem Hinweis auf die aktuelle Startseite, auch in `/about.md` und `/llms-full.txt`.
`/contact` spricht dieselbe Sprache wie die Startseite: eine
Display-Zeile („Schreibt uns.“, ohne Mono-Label „Kontakt“ darüber seit
01.10.2026; die Navbar nennt die Seite), die Adresse als großer unterstrichener Link
mit Kopierknopf, darunter der Hinweis auf die zwei laufenden Pilotbetriebe in der Fertigung in Baden-Württemberg und offene Pilotplätze in einer Haarlinien-Spalte. Die Seite spricht mit
„Du", wie die App. Jeder Satz ist Entwurf, bis Johannes ihn freigibt. Das
`Placeholder`-Bauteil bleibt für künftige offene Stellen; vor jedem Livegang
muss `grep -rn "<Placeholder" app` leer zurückkommen.

**Die Seite ist live** (raban.ai seit 26.08.2026). Impressum und Datenschutz
sind ausgefüllt: Anbieter und Verantwortlicher ist seit 01.10.2026 die Raban GbR
(Simon Waiß und Johannes Koch) mit Postanschrift in Tübingen (§ 5 DDG), vorher Simon als Einzelunternehmen; der Abschnitt `globe-location` ist geschrieben ✅ (geprüft 15.09.2026; die Texte stehen
seit 30.09.2026 in `app/(public)/legal/copy.tsx` und
`app/(public)/privacy/copy.tsx`). **Kontaktadresse ist `humans@raban.ai`** (seit 18.09.2026, vorher `kontakt@raban.ai`) — auf der
Kontaktseite, im Impressum und in der Datenschutzerklärung; das Postfach existiert und empfängt Post ✅
(Johannes' Stand, 18.09.2026). **Das Postfach liegt bei iCloud Mail** (Apple Distribution International,
Irland; Johannes, 03.10.2026: Migadu ist vorbei, kein Google Workspace, später vielleicht Microsoft 365), und
die Datenschutzerklärung nennt es unter Empfänger und Drittländer: Wer das Postfach umzieht, ändert beide
Abschnitte mit — wie beim Globus.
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

**Titel und falsche Adressen (03.10.2026):** Jede Seite trägt im Tab und in
Suchergebnissen ihren eigenen Titel, denselben wie im Markdown („Raban - Über
uns“ …, die Startseite „Raban - Wissen was bleibt“; `titleAt` in
`app/md/pages.ts`, vorher hieß jede Seite nur „Raban“). Eine falsche Adresse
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
