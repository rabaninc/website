import type { Metadata } from "next";
import { PitchArchiv } from "@/app/components/pitch/archiv";
import { Fotos } from "@/app/components/pitch/fotos";
import { Karte } from "@/app/components/pitch/karte";
import { Team } from "@/app/components/pitch/team";
import { BODY, DISPLAY_FIT, LABEL } from "@/app/components/type";
import { titleAt } from "@/app/md/pages";
import { getLocale } from "@/utils/locale-server";

import { ARCHIVE, AWARD, fotosFor, slidesFor, TEAM, teamFor } from "./copy";

// The tab and search results name the page (app/md/pages.ts).
export async function generateMetadata(): Promise<Metadata> {
  return { title: titleAt("/about", await getLocale()) };
}

// /about opens with the AI Start award (2026-10-06; Johannes picked the map):
// one of the winning teams at AI Start, the heading at the display size its
// column allows, the award sentence and current Incubator status under it,
// under that Johannes' three photos from Heilbronn (fotos.tsx, since
// 2026-10-07), and beside it the map that finds Heilbronn (karte.tsx), a
// screen high, as the page opens. Below sits the team section with both
// founders, their photos and LinkedIn (since 2026-10-08, pitch/team.tsx),
// followed by the original 2 September 2026 stage pitch deck tucked into a
// collapsed-by-default historical archive (pitch/archiv.tsx).

export default async function AboutPage() {
  const locale = await getLocale();
  const award = AWARD[locale];
  const archive = ARCHIVE[locale];
  const fotos = fotosFor(locale);
  return (
    <main className="px-[var(--inset)] pb-[var(--inset)] text-ink">
      {/* Award hero with map and Heilbronn photos. No bracket marks at the very
          top of the page (brackets.tsx; Johannes, 2026-10-07). */}
      <section className="relative pt-[var(--nav-h)]">
        <div className="relative">
          {/* What it won fits the first screen, map and all (Johannes,
              2026-10-07, on his phone the map ran under the fold). */}
          <div
            className="relative flex min-h-[calc(100svh-var(--nav-h))] flex-col justify-center py-[var(--pad)] [--karte:min(500px,calc((100svh-var(--nav-h)-2*var(--pad))*0.772))] [--pad:32px] md:[--pad:96px] deck-squat:[--pad:16px]"
          >
            {/* On the desktop, and on a phone on its side, the heading takes
                what the map leaves, the map as tall as the screen allows (its
                box is 440 × 570). Heading and sentence stand together at the
                top, the tops of the heading's capitals on the map's top edge
                (`text-box` trims the line to its cap height). Johannes,
                2026-10-07: first the heading at the top and the sentence at
                the foot, on the baseline of the degrees under the map, left a
                hole between them; then both at the foot; then both at the
                top. On a phone held upright the map goes under the sentence
                and takes the height that is left, at the foot, in the middle
                of the screen with its latitudes, so its frame stands a little
                right of the middle (Johannes, 2026-10-07: first in the right
                corner, then the frame exactly in the middle, which with the
                latitudes hanging out on its left looked off to the left). */}
            <div className="flex flex-1 flex-col gap-8 deck-wide:grid deck-wide:flex-none deck-wide:grid-cols-[minmax(0,1fr)_auto] deck-wide:gap-16 deck-squat:gap-10">
              <div className="flex flex-col gap-6 @container md:gap-10 deck-squat:gap-6">
                <h1 className={`${DISPLAY_FIT} deck-wide:[text-box:trim-start_cap_alphabetic]`}>{award.title}</h1>
                <div className="max-w-[26em]">
                  <p className={`${BODY} text-pretty`}>{award.text}</p>
                  <p className={`${LABEL} mt-4`}>{award.now}</p>
                </div>
                <Fotos photos={fotos} where="spalte" />
              </div>
              {/* The box the map fits is laid over its flex slot: a flex
                  item's own height is not yet known when Chrome resolves cqh
                  in it. */}
              <div className="relative min-h-[160px] flex-1 deck-wide:min-h-0 deck-wide:w-[var(--karte)] deck-wide:flex-none">
                <div className="absolute inset-0 flex items-end justify-center [container-type:size] deck-wide:static deck-wide:block deck-wide:[container-type:normal]">
                  <div className="w-[min(500px,100cqw,100cqh*0.772)] deck-wide:w-full">
                    <Karte {...award.map} opens />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* On a phone the photos come after the map, under the first
              screen (fotos.tsx); on the desktop they stand under the
              sentence. */}
          <Fotos photos={fotos} where="unten" />
        </div>
      </section>
      <Team title={TEAM.title[locale]} people={teamFor(locale)} />
      <PitchArchiv
        label={archive.label}
        title={archive.title}
        subtitle={archive.subtitle}
        notice={archive.notice}
        currentLinkLabel={archive.currentLinkLabel}
        deckTitle={archive.deckTitle}
        deckNote={archive.deckNote}
        slides={slidesFor(locale)}
      />
    </main>
  );
}
