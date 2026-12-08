"use client";

import { useEffect, useRef, useState } from "react";

import type { WindowCopy } from "./window/content";
import { Icon, type IconName } from "./window/icons";

// The app, drawn as a macOS window (2026-09-30, replacing the screenshots;
// redrawn 2026-12-08 for the app as it is now): the grey floor with the three
// lights in its top row, the menu standing on the floor, the white card inset
// on it with rounded corners. It is the app at its real size, pixel for
// pixel: a 1280 × 800 window as the app draws itself from 768px up (everything
// a quarter larger, for a tablet at the machine) — the menu 280px, the card's
// top row 70px, buttons 55px, the buttons on a video 70px. The menu holds one
// entry, „Aufträge“; everything else happens in the card. Everything inside
// is live text on the canvas of app/globals.css (`.app-canvas`), scaled whole
// to the figure's width, so the windows are the same picture at every width,
// in the page's language. The canvas is one picture for assistive tech:
// hidden, with the row's description as the figure's caption.

// The window's three lights, measured on a real macOS window (Buzz, on
// Johannes' Mac, 2026-10-01): 12px across, 20px apart, centred 20px from
// the window's left and top edges. Fill only: the system's fine darker rim
// read as a black outline on the scaled-down window (Johannes, 2026-10-01).
// Colours are tokens in globals.css.
const LIGHTS = ["var(--light-close)", "var(--light-minimize)", "var(--light-zoom)"] as const;

/** The canvas's width in app pixels; the figure scales it to its own. */
const WIDTH = 1280;

export function AppWindow({
  label,
  menu,
  children,
}: {
  /** What the window shows, for readers who don't see it. */
  label: string;
  menu: WindowCopy["menu"];
  children: React.ReactNode;
}) {
  const figure = useRef<HTMLElement>(null);
  const [scale, setScale] = useState<number>();
  useEffect(() => {
    const el = figure.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / WIDTH));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <figure ref={figure} className="@container relative aspect-[16/10]">
      <figcaption className="sr-only">{label}</figcaption>
      <div
        aria-hidden
        className="app-canvas absolute left-0 top-0 select-none overflow-hidden rounded-[14px] bg-app-floor shadow-[var(--window-cast)]"
        style={scale ? { scale } : undefined}
      >
        <div className="absolute left-3.5 top-3.5 flex gap-2">
          {LIGHTS.map((fill) => (
            <span key={fill} className="size-3 rounded-full" style={{ background: fill }} />
          ))}
        </div>
        <Menu menu={menu} />
        <div className="absolute bottom-2.5 left-[280px] right-2.5 top-10 flex flex-col overflow-hidden rounded-[12px] bg-app-card shadow-[var(--app-card-edge)]">
          {children}
        </div>
      </div>
    </figure>
  );
}

/** The menu as the app draws it since 2026-12-06: the window buttons and the
 *  search on top, the one entry „Aufträge“, the person at the foot. */
function Menu({ menu }: { menu: WindowCopy["menu"] }) {
  return (
    <div className="absolute bottom-0 left-0 top-10 flex w-[280px] flex-col px-3 pb-4 text-[20px] leading-[25px]">
      <div className="flex h-[70px] items-center gap-1 text-app-ink/55">
        <span className="flex size-[45px] items-center justify-center text-app-ink/70">
          <Icon name="panel" className="size-5" />
        </span>
        <span className="flex size-[35px] items-center justify-center text-app-ink/35">
          <Icon name="chevronLeft" className="size-5" />
        </span>
        <span className="flex size-[35px] items-center justify-center text-app-ink/35">
          <Icon name="chevronRight" className="size-5" />
        </span>
        <span className="ml-1 flex h-[55px] min-w-0 flex-1 items-center gap-2 rounded-[10px] bg-app-floor-line/35 px-3">
          <Icon name="search" className="size-5 text-app-ink/45" />
          <span className="truncate">{menu.search}</span>
        </span>
      </div>
      <p className="mt-1 flex h-[50px] items-center gap-3 rounded-[10px] bg-app-ink/7 px-3 font-medium">
        <Icon name="clipboard" className="size-5" />
        {menu.orders}
      </p>
      <div className="mt-auto flex items-center gap-3 px-2">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-app-ink text-sm font-medium text-app-card">
          JK
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[17.5px] font-medium leading-tight">{menu.person}</span>
          <span className="block truncate text-[15px] leading-snug text-app-ink/70">{menu.firm}</span>
        </span>
      </div>
    </div>
  );
}

/** The card's top row (the app's Kopfzeile): what the screen is, and on the
 *  right at most two things — a quiet „…“ and the one button that is due. */
export function CardHeader({ icon, title, right }: { icon: IconName; title: string; right?: React.ReactNode }) {
  return (
    <div className="flex h-[70px] shrink-0 items-center gap-2.5 pl-5 pr-[7px] text-[20px] leading-[25px]">
      <Icon name={icon} className="size-5 text-app-grey" />
      <span className="min-w-0 truncate font-medium">{title}</span>
      {right && <div className="ml-auto flex shrink-0 items-center gap-1.5">{right}</div>}
    </div>
  );
}

/** The app's button at its middle size (55px here): ink with the card's
 *  white, pressed for a moment when the scene taps it. */
export function HeadButton({
  icon,
  text,
  pressed = false,
}: {
  icon?: IconName;
  text: string;
  pressed?: boolean;
}) {
  return (
    <span
      className={`flex h-[55px] items-center gap-2.5 rounded-[10px] px-5 font-medium text-app-card transition-[scale,background-color] duration-150 ${
        pressed ? "scale-[0.96] bg-app-ink/75" : "bg-app-ink"
      }`}
    >
      {icon && <Icon name={icon} className="size-[25px]" />}
      {text}
    </span>
  );
}

/** The quiet „…“ beside it. */
export function More() {
  return (
    <span className="flex size-[55px] items-center justify-center text-app-grey">
      <Icon name="ellipsis" className="size-[25px]" />
    </span>
  );
}
