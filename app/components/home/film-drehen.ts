import type { Locale } from "@/utils/locale";

// The second film for the hero, only to compare: shown under /?film=drehen,
// not linked anywhere. Clips from Mixkit (2244, 2246, 2235, 2237; Mixkit Stock
// Video Free License, read 22.12.2026: commercial use, no credit required).
// Once one film is chosen, the other and this switch go.
const FROM = [0, 3.08, 6.08, 9.36, 12.72];
const film = (label: string, jump: string, names: string[]) => ({
  src: "/start/drehen.mp4",
  poster: "/start/drehen-1.jpg",
  label,
  jump,
  length: 18.16,
  steps: names.map((name, i) => ({ name, from: FROM[i] })),
});

export const FILM_DREHEN: Record<Locale, ReturnType<typeof film>> = {
  de: film(
    "Beispiel an einer CNC-Drehmaschine. Eine Hand gibt am Bedienfeld Werte ein, die Anzeige und das Spannfutter werden geprüft, dann startet die Maschine und dreht Stahl.",
    "Zu Schritt",
    ["Werte eingeben", "Anzeige prüfen", "Spannfutter messen", "Starten", "Drehen"],
  ),
  en: film(
    "An example at a CNC lathe. A hand enters values on the control panel, the display and the chuck are checked, then the machine starts and turns steel.",
    "Go to step",
    ["Enter values", "Check display", "Measure chuck", "Start", "Turn"],
  ),
};
