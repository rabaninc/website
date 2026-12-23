"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// The hero's picture: a real task, and under it the thing Raban does with it.
// Three tasks stand to choose from, named by the work and not by the trade, so
// that every firm finds one like its own (Simon, 23.12.2026). The track is the
// film cut into its steps, each as long as it is in the film; it fills as the
// film runs, and a tap on a step jumps there, as at the workplace. The films
// are silent. Untouched, one follows the other; once a reader has chosen a
// task or a step, theirs repeats. For a reader who asked for reduced motion
// the film stands still on the first step until tapped.
// Sources: "montieren" is cut from Pexels videos 30288951 and 30288954,
// "blech" from 31751364 (Pexels License); "einrichten" from Mixkit clips 2244,
// 2246, 2235 and 2237 (Mixkit Stock Video Free License). Both allow commercial
// use without credit; read 23.12.2026.

/** `look`: where the work happens, for the wide cut on a large screen. */
const FILES = {
  montieren: { src: "/start/montieren.mp4", poster: "/start/montieren-1.jpg", look: "50% 25%" },
  blech: { src: "/start/blech.mp4", poster: "/start/blech.jpg", look: "50% 50%" },
  einrichten: { src: "/start/einrichten.mp4", poster: "/start/einrichten.jpg", look: "50% 50%" },
} as const;

type Task = {
  id: keyof typeof FILES;
  /** The work, on its button. */
  name: string;
  /** What the film shows, for readers who don't see it. */
  label: string;
  length: number;
  steps: readonly { name: string; from: number }[];
};

export function SchrittFilm({
  tasks,
  choose,
  jump,
  pause,
  play,
  other,
}: {
  tasks: readonly Task[];
  /** The name of the row of tasks. */
  choose: string;
  /** "Zu Schritt": the start of each step button's name. */
  jump: string;
  pause: string;
  play: string;
  /** For the firm whose task is not here: a question and a link. */
  other: { question: string; link: string };
}) {
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const [task, setTask] = useState(0);
  const [now, setNow] = useState(0);
  const [running, setRunning] = useState(false);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) films.current[0]?.play().catch(() => {});
  }, []);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      setNow(films.current[task]?.currentTime ?? 0);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [task]);

  const { steps, length } = tasks[task];
  const active = Math.max(0, steps.findLastIndex((s) => now >= s.from - 0.01));

  const show = (i: number, from = 0) => {
    films.current.forEach((el, k) => k !== i && el?.pause());
    const el = films.current[i];
    if (!el) return;
    el.currentTime = from;
    el.play().catch(() => {});
    setNow(from);
    setTask(i);
  };
  const toggle = () => {
    const el = films.current[task];
    if (el?.paused) el.play().catch(() => {});
    else el?.pause();
  };

  return (
    <div>
      <div role="group" aria-label={choose} className="mb-3 flex gap-x-4 sm:gap-x-8">
        {tasks.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={i === task}
            onClick={() => {
              setChosen(true);
              show(i);
            }}
            className={`min-h-[44px] cursor-pointer border-b-[3px] bg-transparent p-0 text-left text-[15px] leading-tight min-[360px]:whitespace-nowrap sm:text-[20px] ${
              i === task ? "border-reseda font-medium" : "border-transparent hover:border-ink/25"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="relative aspect-[10/11] overflow-hidden rounded-[14px] bg-app-video sm:aspect-video lg:aspect-auto lg:h-[clamp(340px,calc(100svh-486px),640px)]">
        {tasks.map((x, i) => (
          <video
            key={x.id}
            ref={(el) => {
              films.current[i] = el;
            }}
            src={FILES[x.id].src}
            poster={FILES[x.id].poster}
            muted
            playsInline
            // The next film loads while the one before it is running.
            preload={i === task || i === task + 1 ? "auto" : "none"}
            aria-label={x.label}
            aria-hidden={i !== task}
            onPlay={() => setRunning(true)}
            onPause={(e) => i === task && !e.currentTarget.ended && setRunning(false)}
            onEnded={() => show(chosen ? i : (i + 1) % tasks.length)}
            className={`absolute inset-0 size-full object-cover ${i === task ? "" : "invisible"}`}
            style={{ objectPosition: FILES[x.id].look }}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-app-video/75 to-transparent" />
        <p className="pointer-events-none absolute bottom-5 left-5 right-20 flex items-baseline gap-3 text-[26px] font-medium leading-none tracking-[-0.01em] text-app-video-ink sm:bottom-7 sm:left-7 sm:text-[36px]">
          <span className="tabular-nums opacity-70">{active + 1}</span>
          {steps[active].name}
        </p>
        <button
          type="button"
          onClick={toggle}
          aria-label={running ? pause : play}
          className="absolute bottom-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-[10px] bg-app-video/45 text-app-video-ink hover:bg-app-video/70 sm:bottom-5 sm:right-5"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="currentColor">
            {running ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l12 8-12 8z" />}
          </svg>
        </button>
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
                onClick={() => {
                  setChosen(true);
                  show(task, s.from + 0.02);
                }}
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
      <p className="mt-6 text-[18px] leading-[1.4]">
        {other.question}{" "}
        <Link href="/contact" className="font-medium text-reseda underline underline-offset-4 hover:text-slab">
          {other.link}
        </Link>
      </p>
    </div>
  );
}
