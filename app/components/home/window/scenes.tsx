"use client";

import Image, { type StaticImageData } from "next/image";

import druckbogen from "@/public/fenster/druckbogen.jpg";
import schachtel from "@/public/fenster/schachtel.jpg";

import { AppWindow, CardHeader, HeadButton, More } from "../app-window";

import type { WindowCopy } from "./content";
import { Icon, type IconName } from "./icons";
import { Playback, Show, useClock } from "./playback";
import { RabanSign } from "./raban-sign";

// The three scenes of "So arbeitet Raban" (2026-12-08, replacing the five of
// 2026-09-30, since the app is now built around one thing): someone films a
// task once, Raban splits the video into steps and the lead checks them, and
// everyone else follows the video at the machine. Each plays once on its own
// clock (./playback.tsx); the times are milliseconds from the moment the
// window comes into view. Sizes are the app's own (../app-window.tsx draws
// the app at its real size). In the app a process is nothing but its video:
// the card's top row names it, the video fills the card, and every control
// lies on the video — one size, two tones — so the scenes are built from the
// same few pieces: Film, Chip, VButton, Bar.

type Scene = { c: WindowCopy; label: string };

/** Seconds as the app writes them: 0:52. */
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** 0 → 1 between two moments of the scene's clock, eased out. */
function glide(t: number, from: number, to: number) {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return 1 - (1 - x) ** 3;
}

/* ── The pieces on a video ──────────────────────────────────────────────── */

/** The video, filling the card under its top row: 6px of card around it, the
 *  app's large radius, a fall to black at top and bottom so the white
 *  controls stand on any picture. `look` is where in the picture the camera
 *  is, so each step shows another part of the same film. */
function Film({ look = "50% 50%", children }: { look?: string; children: React.ReactNode }) {
  return (
    <div className="relative mx-[7px] mb-[7px] min-h-0 flex-1 overflow-hidden rounded-[12.5px] bg-app-video text-[20px] leading-[25px] text-app-video-ink">
      <Image
        src={druckbogen}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 90vw"
        className="object-cover transition-[object-position] duration-700 ease-out"
        style={{ objectPosition: look }}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-app-video/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-app-video/75 to-transparent" />
      {children}
    </div>
  );
}

/** A button on the video: the app's large size (70px here), dark and
 *  see-through, or white for the one step forward. */
function VButton({
  icon,
  text,
  light = false,
  pressed = false,
  children,
}: {
  icon?: IconName;
  text?: string;
  light?: boolean;
  pressed?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <span
      className={`flex h-[70px] shrink-0 items-center justify-center gap-2.5 rounded-[12.5px] font-medium transition-[scale,opacity] duration-150 ${
        text ? "px-6" : "w-[70px]"
      } ${light ? "bg-app-video-ink text-app-video" : "bg-app-video/45 backdrop-blur-md"} ${
        pressed ? "scale-[0.96] opacity-80" : ""
      }`}
    >
      {icon && <Icon name={icon} className="size-[25px]" />}
      {children}
      {text}
    </span>
  );
}

/** A step's number in its square, white for the one that runs. */
function Number_({ n }: { n: number }) {
  return (
    <span className="flex size-[50px] shrink-0 items-center justify-center rounded-[7.5px] bg-app-video-ink font-medium tabular-nums text-app-video">
      {n}
    </span>
  );
}

/** Top left on the video: the step that runs. With `field` it is the step's
 *  name as the lead edits it, without the arrow that opens the list. */
function Chip({ n, name, field = false }: { n: number; name: string; field?: boolean }) {
  return (
    <span className="flex h-[70px] min-w-0 items-center gap-[15px] rounded-[12.5px] bg-app-video/45 pl-2.5 pr-5 backdrop-blur-md">
      <Number_ n={n} />
      <span className="truncate text-[22.5px] font-medium">{name}</span>
      {!field && <Icon name="chevronDown" className="size-[25px] opacity-70" />}
    </span>
  );
}

/** The three filled marks in the middle of a video (lucide's SkipBack, Play,
 *  SkipForward, filled as the app fills them). */
function Mark({ name }: { name: "back" | "play" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[25px]" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {name === "play" && <path d="M7 4l12 8-12 8z" />}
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

/** Where the camera looks in the one photo, step by step. */
const LOOKS = ["50% 20%", "20% 55%", "80% 45%", "45% 90%", "65% 30%"];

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
            <Tile photo={druckbogen} name={c.process} length={clock(c.length)} state={r.draft} />
          </Show>
        )}
        <Tile photo={schachtel} name={r.tiles[0].name} length={r.tiles[0].length} state={r.checked} />
        <Tile photo={druckbogen} look="50% 100%" name={r.tiles[1].name} length={r.tiles[1].length} state={r.checked} />
      </div>
      {watching && (
        <p className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-3 text-[20px] leading-[25px] text-app-grey">
          <RabanSign className="size-6" script={[[BACK, "denkt"]]} />
          {r.watching}
        </p>
      )}
      {filming && (
        <div className="absolute inset-0 z-10 overflow-hidden bg-app-video text-[20px] leading-[25px] text-app-video-ink">
          <Image src={druckbogen} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-cover" />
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

/** A process in a job, as the app shows it: a still from its video with the
 *  play mark and its length, under it the name and where it stands. */
function Tile({
  photo,
  look = "50% 50%",
  name,
  length,
  state,
}: {
  photo: StaticImageData;
  look?: string;
  name: string;
  length: string;
  state: string;
}) {
  return (
    <div className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-[12.5px] bg-app-fill text-app-video-ink">
        <Image src={photo} alt="" fill sizes="(min-width: 1024px) 20vw, 30vw" className="object-cover" style={{ objectPosition: look }} />
        <span className="absolute left-1/2 top-1/2 flex size-[55px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[10px] bg-app-video/45 backdrop-blur-md">
          <Mark name="play" />
        </span>
        <span className="absolute bottom-2 right-2 rounded-[7.5px] bg-app-video/60 px-2 text-[15px] font-medium tabular-nums">{length}</span>
      </div>
      <p className="mt-3 line-clamp-2 font-medium leading-[1.25]">{name}</p>
      <p className="mt-1 text-[17.5px] text-app-grey">{state}</p>
    </div>
  );
}

/* ── 02 Check: Raban's steps on the bar, the lead moves one and checks ──── */

const SET = 350; // the first step lands on the bar
const EACH = 260; // …and one more this often
const GRIP = SET + 5 * EACH + 500; // the grip of step 3 is taken
const DROP = GRIP + 1300; // …and let go six seconds later in the film
const SAVE = DROP + 600; // „Speichern“
const SAVED = SAVE + 280;
const CHECK = SAVED + 1000; // „Geprüft“
const CHECKED = CHECK + 280;

export function CheckScene({ c, label }: Scene) {
  return (
    <Playback length={CHECKED + 900}>
      <AppWindow label={label} menu={c.menu}>
        <Check c={c} />
      </AppWindow>
    </Playback>
  );
}

function Check({ c }: { c: WindowCopy }) {
  const t = useClock();
  const k = c.check;
  const editing = t < SAVED;
  // Step 3 starts six seconds later once the lead has moved its grip.
  const moved = c.steps[2].from + 6 * glide(t, GRIP, DROP);
  const starts = c.steps.map((s, i) => (i === 2 ? moved : s.from));
  const shown = t < SET ? 0 : Math.min(c.steps.length, 1 + Math.floor((t - SET) / EACH));
  // The picture follows the grip; before, it stands on the step that came in last.
  const active = t >= GRIP ? (editing ? 2 : 0) : Math.max(0, shown - 1);
  const now = editing ? starts[active] : 0;
  return (
    <>
      <CardHeader
        icon="tasks"
        title={c.process}
        right={
          editing ? undefined : t < CHECKED ? (
            <>
              <More />
              <HeadButton icon="check" text={k.checked} pressed={t >= CHECK} />
            </>
          ) : (
            <>
              <More />
              <HeadButton text={k.doing} />
            </>
          )
        }
      />
      <Film look={LOOKS[active]}>
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-[15px]">
          <Chip n={active + 1} name={c.steps[active].name} field={editing} />
          <div className="flex shrink-0 gap-2.5">
            {editing ? (
              <>
                <VButton text={k.cancel} />
                <VButton icon="check" text={k.save} light pressed={t >= SAVE} />
              </>
            ) : (
              <>
                <VButton icon="volumeX" />
                <VButton icon="maximize" />
              </>
            )}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center gap-[15px]">
          <VButton>
            <Mark name="back" />
          </VButton>
          <VButton>
            <Mark name="play" />
          </VButton>
          <VButton>
            <Mark name="next" />
          </VButton>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-[15px] pb-2.5">
          {editing && (
            <div className="flex gap-2.5">
              <VButton icon="plus" text={k.add} />
              <VButton icon="trash" />
            </div>
          )}
          <Bar starts={starts} length={c.length} now={now} active={active} handles={editing} shown={shown} />
        </div>
      </Film>
    </>
  );
}

/* ── 03 Follow: at the machine the step repeats until it is done ────────── */

const LOOP = 2600; // one pass through a step, on the scene's clock
const NEXT = 3000; // „Fertig, weiter“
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
  const f = c.follow;
  // Step 2 repeats; one tap, and step 3 does. The window rests in step 3.
  const active = t >= NEXT_UP ? 2 : 1;
  const starts = c.steps.map((s) => s.from);
  const from = starts[active];
  const to = starts[active + 1] ?? c.length;
  const since = active === 2 ? t - NEXT_UP : t;
  const part = Number.isFinite(t) ? (since % LOOP) / LOOP : 0.4;
  const step = c.steps[active];
  return (
    <>
      <CardHeader icon="tasks" title={c.process} />
      <Film look={LOOKS[active]}>
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-[15px]">
          <Chip n={active + 1} name={step.name} />
          <div className="flex shrink-0 gap-2.5">
            <VButton icon="volumeX" />
            <VButton icon="maximize" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-[15px] pb-2.5">
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-[560px] pb-1 leading-[1.3]">
              <p className="font-medium">{step.says}</p>
              {active === 2 && <p className="opacity-85">{f.note}</p>}
            </div>
            <div className="flex shrink-0 gap-2.5">
              <VButton icon="chevronLeft" />
              <VButton icon="check" text={f.next} light pressed={t >= NEXT && t < NEXT_UP} />
            </div>
          </div>
          <Bar starts={starts} length={c.length} now={from + (to - from) * part} active={active} />
        </div>
      </Film>
    </>
  );
}
