"use client";

import Image, { type StaticImageData } from "next/image";

import s1 from "@/public/start/montieren-1.jpg";
import s2 from "@/public/start/montieren-2.jpg";
import s3 from "@/public/start/montieren-3.jpg";
import s4 from "@/public/start/montieren-4.jpg";
import s5 from "@/public/start/montieren-5.jpg";
import fertig from "@/public/start/montieren-fertig.jpg";
import kabel from "@/public/start/montieren-kabel.jpg";

import { AppWindow, CardHeader, HeadButton, More } from "../app-window";

import type { WindowCopy } from "./content";
import { Icon, type IconName } from "./icons";
import { Playback, Show, useClock } from "./playback";
import { RabanSign } from "./raban-sign";

// The three scenes of "So arbeitet Raban" (2026-12-08, redrawn 2026-12-12 to
// match the app again): someone films a task once, Raban splits the video into
// steps and the lead checks them, and everyone else follows the video at the
// machine. Each plays once on its own clock (./playback.tsx); the times are
// milliseconds from the moment the window comes into view. Sizes are the
// app's own (../app-window.tsx draws the app at its real size). In the app an
// Ablauf is its video: the card's top row holds only its name and the ×, the
// video stands at the top in its own shape with the bar lying on its foot,
// and the buttons sit under it on the card.

type Scene = { c: WindowCopy; label: string };

/** Seconds as the app writes them: 0:52. */
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** 0 → 1 between two moments of the scene's clock, eased out. */
function glide(t: number, from: number, to: number) {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return 1 - (1 - x) ** 3;
}

/* ── The pieces of an open Ablauf ───────────────────────────────────────── */

/** The video at the top of the card, as wide as the card and in its own
 *  shape, the app's large radius, a fall to black at its foot so the white
 *  bar stands on any picture. `look` is where in the picture the camera is,
 *  so each step shows another part of the same film. */
function Film({ step, children }: { step: number; children: React.ReactNode }) {
  return (
    <div className="relative mx-[7px] aspect-video shrink-0 overflow-hidden rounded-[12.5px] bg-app-video text-[20px] leading-[25px] text-app-video-ink">
      <Image
        src={STILLS[step]}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 90vw"
        className="object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-app-video/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-[15px]">{children}</div>
    </div>
  );
}

/** A button on the video: dark and see-through (the camera's ×). */
function VButton({ icon }: { icon: IconName }) {
  return (
    <span className="flex size-[70px] shrink-0 items-center justify-center rounded-[12.5px] bg-app-video/45 backdrop-blur-md">
      <Icon name={icon} className="size-[25px]" />
    </span>
  );
}

/** A button under the video, on the card: the app's large size, still, or
 *  filled for play, the check mark and „Geprüft“. */
function CButton({
  icon,
  text,
  filled = false,
  pressed = false,
  children,
}: {
  icon?: IconName;
  text?: string;
  filled?: boolean;
  pressed?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <span
      className={`flex h-[55px] shrink-0 items-center justify-center gap-2.5 rounded-[10px] font-medium transition-[scale,opacity] duration-150 ${
        text ? "px-6" : "w-[55px]"
      } ${filled ? "bg-app-ink text-app-card" : "text-app-ink"} ${pressed ? "scale-[0.94] opacity-80" : ""}`}
    >
      {icon && <Icon name={icon} className="size-[25px]" />}
      {children}
      {text}
    </span>
  );
}

/** The row under the video: left what the lead may do, in the middle back,
 *  play and next, right the rest and the sound. */
function Controls({
  left,
  right,
  playing = false,
  next = false,
}: {
  left?: React.ReactNode;
  right?: React.ReactNode;
  playing?: boolean;
  next?: boolean;
}) {
  return (
    <div className="mx-[7px] mt-2.5 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2.5 px-1 text-[20px] leading-[25px]">
      <div className="flex gap-2.5">{left}</div>
      <div className="flex items-center gap-[15px]">
        <CButton>
          <Mark name="back" />
        </CButton>
        <CButton filled>
          <Mark name={playing ? "pause" : "play"} />
        </CButton>
        <CButton pressed={next}>
          <Mark name="next" />
        </CButton>
      </div>
      <div className="flex justify-end gap-2.5">
        {right}
        <CButton icon="volumeX" />
      </div>
    </div>
  );
}

/** The × at the right of the card's top row: the only thing there besides
 *  the name. */
function Close() {
  return (
    <span className="flex size-[55px] items-center justify-center text-app-grey">
      <Icon name="x" className="size-[25px]" />
    </span>
  );
}

/** The filled marks under a video (lucide's SkipBack, Play, Pause,
 *  SkipForward, filled as the app fills them). */
function Mark({ name }: { name: "back" | "play" | "pause" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[25px]" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {name === "play" && <path d="M7 4l12 8-12 8z" />}
      {name === "pause" && (
        <>
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </>
      )}
      {name === "back" && (
        <>
          <path d="M19 20 9 12l10-8z" />
          <path d="M5 19V5" fill="none" />
        </>
      )}
      {name === "next" && (
        <>
          <path d="m5 4 10 8-10 8z" />
          <path d="M19 5v14" fill="none" />
        </>
      )}
    </svg>
  );
}

/** The bar at the foot of every video: the time now, the track, the length.
 *  Over each step's start stands its number, the running step's stretch is
 *  lighter. With `handles` (editing) a grip sits on every start instead. Only
 *  the first `shown` steps are there yet. */
function Bar({
  starts,
  length,
  now,
  active,
  handles = false,
  shown,
}: {
  starts: number[];
  length: number;
  now: number;
  active: number;
  handles?: boolean;
  shown?: number;
}) {
  const pct = (s: number) => `${(Math.min(length, Math.max(0, s)) / length) * 100}%`;
  const count = shown ?? starts.length;
  const from = starts[active] ?? 0;
  const to = starts[active + 1] ?? length;
  return (
    <div className="flex items-center gap-[15px] text-[17.5px] tabular-nums">
      <span className="w-[52px] shrink-0 text-right">{clock(now)}</span>
      <div className="relative min-w-0 flex-1 pb-5 pt-[34px]">
        <div className="relative">
          {starts.map((s, i) => (
            <span
              key={i}
              className={`absolute flex -translate-x-1/2 flex-col items-center gap-[5px] text-[15px] font-medium leading-none transition-opacity duration-300 ${
                handles ? "bottom-1/2 translate-y-[17px]" : "bottom-full mb-2"
              } ${i >= count ? "opacity-0" : !handles && i !== active ? "opacity-60" : ""}`}
              style={{ left: pct(s) }}
            >
              {i + 1}
              {handles && (
                <span className={`h-[30px] w-2.5 rounded-[5px] bg-app-video-ink shadow-sm transition-[scale] ${i === active ? "scale-x-150" : ""}`} />
              )}
            </span>
          ))}
          <div className="relative h-[7.5px] overflow-hidden rounded-[5px] bg-app-video-ink/25">
            <div className="absolute inset-y-0 bg-app-video-ink/30" style={{ left: pct(from), width: `calc(${pct(to)} - ${pct(from)})` }} />
            <div className="absolute inset-y-0 left-0 bg-app-video-ink" style={{ width: pct(now) }} />
            {starts.slice(1, count).map((s, i) => (
              <span key={i} className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-app-video/70" style={{ left: pct(s) }} />
            ))}
          </div>
        </div>
      </div>
      <span className="w-[52px] shrink-0 opacity-80">{clock(length)}</span>
    </div>
  );
}

/** A still of every step of the one task. */
const STILLS = [s1, s2, s3, s4, s5];

/* ── 01 Record: in a job, someone films the task once ───────────────────── */

const TAP = 900; // „Video aufnehmen“ is tapped
const CAMERA = 1150; // the camera lies over the card
const ROLL = 1700; // it records
const ROLLS = 3350; // …for this long on the scene's clock
const STOP = ROLL + ROLLS;
const BACK = STOP + 350; // the job again; Raban watches the video
const THERE = BACK + 2100; // the new process stands in the job

export function RecordScene({ c, label }: Scene) {
  return (
    <Playback length={THERE + 900}>
      <AppWindow label={label} menu={c.menu}>
        <Record c={c} />
      </AppWindow>
    </Playback>
  );
}

function Record({ c }: { c: WindowCopy }) {
  const t = useClock();
  const r = c.record;
  const filming = t >= CAMERA && t < BACK;
  const watching = t >= BACK && t < THERE;
  // The film's clock runs faster than the scene's: the whole 2:14 in a few seconds.
  const filmed = t < ROLL ? 0 : Math.min(c.length, ((t - ROLL) / ROLLS) * c.length);
  return (
    <>
      <CardHeader
        icon="clipboard"
        title={c.order}
        right={
          <>
            <More />
            <HeadButton icon="video" text={r.button} pressed={t >= TAP && t < CAMERA} />
          </>
        }
      />
      <div className="grid min-h-0 flex-1 grid-cols-3 content-start gap-5 px-5 pt-2.5 text-[20px] leading-[25px]">
        {t >= THERE && (
          <Show at={THERE}>
            <Tile photo={s3} name={c.process} />
          </Show>
        )}
        <Tile photo={s1} name={r.tiles[0]} />
        <Tile photo={s2} name={r.tiles[1]} />
        <Tile photo={kabel} name={r.tiles[2]} />
        <Tile photo={fertig} name={r.tiles[3]} />
      </div>
      {watching && (
        <p className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-3 text-[20px] leading-[25px] text-app-grey">
          <RabanSign className="size-6" script={[[BACK, "denkt"]]} />
          {r.watching}
        </p>
      )}
      {filming && (
        <div className="absolute inset-0 z-10 overflow-hidden bg-app-video text-[20px] leading-[25px] text-app-video-ink">
          <Image src={STILLS[Math.min(4, Math.max(0, Math.floor((filmed / c.length) * 5)))]} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-app-video/75 to-transparent" />
          <div className="absolute left-[15px] top-[15px]">
            <VButton icon="x" />
          </div>
          <span className="absolute left-1/2 top-[15px] flex h-[70px] -translate-x-1/2 items-center gap-3 rounded-[12.5px] bg-app-video/45 px-6 text-[22.5px] font-medium tabular-nums backdrop-blur-md">
            {t >= ROLL && <span className="size-3 rounded-[3px] bg-app-video-ink motion-safe:animate-pulse" />}
            {clock(filmed)}
          </span>
          {/* The trigger: a white square to start, and while it records the square that stops it. */}
          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <span
              className={`flex size-[90px] items-center justify-center rounded-[20px] border-[5px] border-app-video-ink transition-[scale] duration-150 ${
                t >= STOP ? "scale-[0.94]" : ""
              }`}
            >
              <span className={`bg-app-video-ink transition-all duration-200 ${t >= ROLL ? "size-[30px] rounded-[6px]" : "size-[66px] rounded-[13px]"}`} />
            </span>
          </div>
        </div>
      )}
    </>
  );
}

/** An Ablauf in a job, as the app shows it: its symbol and name, under it a
 *  still from its video with a small play mark; a draft says so under it. */
function Tile({
  photo,
  look = "50% 50%",
  name,
  state,
}: {
  photo: StaticImageData;
  look?: string;
  name: string;
  state?: string;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-3 flex min-w-0 items-center gap-2 font-medium leading-[1.25]">
        <Icon name="tasks" className="size-5 shrink-0 text-app-grey" />
        <span className="truncate">{name}</span>
      </p>
      <div className="relative aspect-video overflow-hidden rounded-[12.5px] bg-app-fill text-app-video-ink">
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 20vw, 30vw" className="object-cover" style={{ objectPosition: look }} />
        <span className="absolute left-1/2 top-1/2 flex size-[40px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[7.5px] bg-app-video/45 backdrop-blur-md">
          <Mark name="play" />
        </span>
      </div>
      {state && <p className="mt-2 text-[17.5px] text-app-grey">{state}</p>}
    </div>
  );
}

/* ── 02 Check: Raban's steps on the bar, the lead moves one and checks ──── */

const SET = 350; // the first step lands on the bar
const EACH = 260; // …and one more this often
const GRIP = SET + 5 * EACH + 500; // the grip of step 3 is taken
const DROP = GRIP + 1300; // …and let go six seconds later in the film
const SAVE = DROP + 600; // the check mark under the video
const SAVED = SAVE + 280;

export function CheckScene({ c, label }: Scene) {
  return (
    <Playback length={SAVED + 1200}>
      <AppWindow label={label} menu={c.menu}>
        <Check c={c} />
      </AppWindow>
    </Playback>
  );
}

function Check({ c }: { c: WindowCopy }) {
  const t = useClock();
  const editing = t < SAVED;
  // Step 3 starts six seconds later once the user has moved its grip.
  const moved = c.steps[2].from + 6 * glide(t, GRIP, DROP);
  const starts = c.steps.map((s, i) => (i === 2 ? moved : s.from));
  const shown = t < SET ? 0 : Math.min(c.steps.length, 1 + Math.floor((t - SET) / EACH));
  // The picture follows the grip; before, it stands on the step that came in last.
  const active = t >= GRIP ? (editing ? 2 : 0) : Math.max(0, shown - 1);
  const now = editing ? starts[active] : 0;
  return (
    <>
      <CardHeader icon="tasks" title={c.process} right={<Close />} />
      <Film step={active}>
        <Bar starts={starts} length={c.length} now={now} active={active} handles={editing} shown={shown} />
      </Film>
      <Controls
        left={editing ? <CButton icon="check" filled pressed={t >= SAVE} /> : <CButton icon="ellipsis" />}
        right={null}
      />
    </>
  );
}

/* ── 03 Follow: at the machine the video plays, „next“ jumps a step ─────── */

const NEXT = 3000; // the next-step button
const NEXT_UP = NEXT + 280;

export function FollowScene({ c, label }: Scene) {
  return (
    <Playback length={NEXT_UP + 2400}>
      <AppWindow label={label} menu={c.menu}>
        <Follow c={c} />
      </AppWindow>
    </Playback>
  );
}

function Follow({ c }: { c: WindowCopy }) {
  const t = useClock();
  // Step 2 plays; one tap, and step 3 does. The window rests in step 3.
  const active = t >= NEXT_UP ? 2 : 1;
  const starts = c.steps.map((s) => s.from);
  const from = starts[active];
  const to = starts[active + 1] ?? c.length;
  const since = active === 2 ? t - NEXT_UP : t;
  const part = Number.isFinite(since) ? Math.min(0.9, since / 4000) : 0.4;
  return (
    <>
      <CardHeader icon="tasks" title={c.process} right={<Close />} />
      <Film step={active}>
        <Bar starts={starts} length={c.length} now={from + (to - from) * part} active={active} />
      </Film>
      <Controls playing next={t >= NEXT && t < NEXT_UP} />
    </>
  );
}
