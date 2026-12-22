"use client";

import { useEffect, useRef, useState } from "react";

// The hero's picture: one real task at a CNC lathe, and under it the
// thing Raban does with it. The track is the film cut into its steps, each as
// long as it is in the film; it fills as the film runs, and a tap on a step
// jumps there, as at the machine. The film is silent and loops; for a reader
// who asked for reduced motion it stands still on the first step until tapped.
// Cut from Mixkit clips 2244, 2246, 2235 and 2237 (Mixkit Stock Video Free
// License: commercial use, no credit required; read 22.12.2026).

export function SchrittFilm({
  steps,
  length,
  label,
  jump,
}: {
  steps: readonly { name: string; from: number }[];
  length: number;
  /** What the film shows, for readers who don't see it. */
  label: string;
  /** "Zu Schritt" — the start of each step button's name. */
  jump: string;
}) {
  const film = useRef<HTMLVideoElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    let frame = 0;
    const tick = () => {
      setNow(el.currentTime);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const active = Math.max(0, steps.findLastIndex((s) => now >= s.from - 0.01));
  const go = (i: number) => {
    const el = film.current;
    if (!el) return;
    el.currentTime = steps[i].from + 0.02;
    el.play().catch(() => {});
  };

  return (
    <div>
      <div className="relative aspect-[10/11] overflow-hidden rounded-[14px] bg-app-video sm:aspect-video lg:aspect-auto lg:h-[clamp(360px,calc(100svh-430px),640px)]">
        <video
          ref={film}
          src="/start/drehen.mp4"
          poster="/start/schritt-1.jpg"
          muted
          loop
          playsInline
          preload="auto"
          aria-label={label}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-app-video/75 to-transparent" />
        <p className="pointer-events-none absolute bottom-5 left-5 flex items-baseline gap-3 text-[26px] font-medium leading-none tracking-[-0.01em] text-app-video-ink sm:bottom-7 sm:left-7 sm:text-[36px]">
          <span className="tabular-nums opacity-70">{active + 1}</span>
          {steps[active].name}
        </p>
      </div>
      <ol
        className="mt-3 grid gap-1.5"
        style={{ gridTemplateColumns: steps.map((s, i) => `${(steps[i + 1]?.from ?? length) - s.from}fr`).join(" ") }}
      >
        {steps.map((s, i) => {
          const to = steps[i + 1]?.from ?? length;
          const part = Math.min(1, Math.max(0, (now - s.from) / (to - s.from)));
          return (
            <li key={s.name} className="min-w-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`${jump} ${i + 1}: ${s.name}`}
                aria-current={i === active ? "step" : undefined}
                className="group block w-full cursor-pointer bg-transparent p-0 py-2 text-left"
              >
                <span className="relative block h-2 overflow-hidden rounded-[3px] bg-ink/15 group-hover:bg-ink/25">
                  <span className="absolute inset-y-0 left-0 bg-reseda" style={{ width: `${part * 100}%` }} />
                </span>
                <span className={`mt-2.5 block text-[15px] leading-tight max-md:text-center ${i === active ? "font-medium" : ""}`}>
                  <span className="tabular-nums md:mr-1.5">{i + 1}</span>
                  <span className="max-md:hidden">{s.name}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
