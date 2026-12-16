"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { Brackets } from "../home/brackets";
import { BARE, LABEL } from "../type";
import { type Slide, SlideStack } from "./slide-stack";

// Collapsed-by-default historical archive below the team section on /about:
// keeps the 2 September 2026 AI Start stage pitch deck accessible without
// letting visitors stumble into outdated product details or pricing. Mounting
// SlideStack only once opened ensures its scroll and font measurements run on
// visible layout and avoids preloading archive slide images while collapsed.
type Props = {
  label: string;
  title: string;
  subtitle: string;
  notice: string;
  currentLinkLabel: string;
  deckTitle: string;
  deckNote: string;
  slides: readonly Slide[];
};

export function PitchArchiv({
  label,
  title,
  subtitle,
  notice,
  currentLinkLabel,
  deckTitle,
  deckNote,
  slides,
}: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="relative pb-16 pt-20 md:pb-32 md:pt-[120px]">
      <Brackets inset="0px" up bottom={false} />
      <div className="border-b border-t border-ink/25">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((was) => !was)}
          className="flex w-full cursor-pointer items-start justify-between gap-6 py-6 text-left hover:text-ink/70"
        >
          <span className="max-w-[44ch]">
            <span className={`${LABEL} block`}>{label}</span>
            <span
              id={headingId}
              className="mt-3 block text-[22px] font-medium leading-[1.12] tracking-[-0.02em] md:text-[26px]"
            >
              {title}
            </span>
            <span className={`${BARE} mt-2 block text-[15px] leading-[1.35]`}>{subtitle}</span>
          </span>
          <span
            aria-hidden
            className={`mt-1 grid size-5 flex-none place-items-center border border-ink transition-transform ${
              open ? "rotate-180" : ""
            }`}
          >
            <svg width="8" height="5" viewBox="0 0 8 5" fill="none">
              <path d="M0.5 0.5L4 4L7.5 0.5" stroke="currentColor" />
            </svg>
          </span>
        </button>
      </div>

      {open && (
        <div id={panelId} className="flow-root pt-10 md:pt-14">
          <div className="max-w-[46ch] border-l border-ink/30 pl-3">
            <p className={`${LABEL} mb-2`}>{label}</p>
            <p className={`${BARE} text-[15px] leading-[1.35]`}>
              {notice}{" "}
              <Link href="/" className="underline decoration-1 underline-offset-4 hover:text-ink/60">
                {currentLinkLabel}
              </Link>
              .
            </p>
          </div>
          <SlideStack title={deckTitle} note={deckNote} slides={slides} />
        </div>
      )}
    </section>
  );
}
