"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TOUR_STEPS, endTour, useTourOpen } from "@/lib/dash/tour";
import { Icon } from "./icons";
import { cx } from "./ui";

const PAD = 8; // space between the element and the spotlight edge
const GAP = 14; // space between the spotlight and the card
const CARD_W = 380;

type Box = { top: number; left: number; width: number; height: number };

const find = (id?: string) => (id ? document.querySelector<HTMLElement>(`[data-tour="${id}"]`) : null);

/** Is the element inside a sticky bar, so it never needs scrolling? */
const isPinned = (el: HTMLElement) => !!el.closest("header.sticky, [data-tour='filters']");

/** Bottom edge of the sticky header and filter bar: content above it is hidden. */
function topInset(): number {
  const bar = find("filters");
  const b = bar?.getBoundingClientRect().bottom ?? 0;
  return Math.max(56, b);
}

function scrollToStep(el: HTMLElement) {
  if (isPinned(el)) return;
  const r = el.getBoundingClientRect();
  const inset = topInset();
  const room = window.innerHeight - inset;
  // Short elements leave room below for the card; tall ones start just under the bars.
  const y = r.height + 240 < room ? inset + 24 : inset + 12;
  window.scrollTo({ top: window.scrollY + r.top - y, behavior: "smooth" });
}

/** A step-by-step guided tour of the dashboard with a spotlight on each part. */
export function Tour() {
  const open = useTourOpen();
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [card, setCard] = useState<{ top: number; left: number; docked: boolean }>({ top: 0, left: 0, docked: true });
  const cardRef = useRef<HTMLDivElement>(null);
  // Only re-render when the card actually moves (the follower runs every frame).
  const place = useCallback((c: { top: number; left: number; docked: boolean }) => setCard((o) => (o.top === c.top && o.left === c.left && o.docked === c.docked ? o : c)), []);
  const step = TOUR_STEPS[i];
  const last = i === TOUR_STEPS.length - 1;

  const close = useCallback(() => {
    endTour();
    setI(0);
  }, []);
  const go = useCallback((d: number) => setI((n) => Math.min(TOUR_STEPS.length - 1, Math.max(0, n + d))), []);

  // Bring each step's element into view.
  useEffect(() => {
    if (!open) return;
    const el = find(step.target);
    if (el) scrollToStep(el);
    else if (!step.target) setBox(null);
    cardRef.current?.focus({ preventScroll: true });
  }, [open, i, step.target]);

  // Follow the element while the page scrolls, resizes or reflows.
  useLayoutEffect(() => {
    if (!open) return;
    let raf = 0;
    const tick = () => {
      const el = find(step.target);
      // The visible area: on phones the layout viewport can be larger than the screen.
      const vw = window.visualViewport?.width ?? window.innerWidth;
      const vh = window.visualViewport?.height ?? window.innerHeight;
      const ch = cardRef.current?.offsetHeight ?? 220;
      const cw = Math.min(CARD_W, vw - 24);
      if (!el) {
        setBox(null);
        place({ top: Math.max(12, (vh - ch) / 2), left: (vw - cw) / 2, docked: false });
      } else {
        const r = el.getBoundingClientRect();
        const b = { top: r.top - PAD, left: r.left - PAD, width: r.width + 2 * PAD, height: r.height + 2 * PAD };
        setBox((o) => (o && o.top === b.top && o.left === b.left && o.width === b.width && o.height === b.height ? o : b));
        const left = Math.min(Math.max(12, r.left), vw - cw - 12);
        const below = vh - (b.top + b.height);
        const above = b.top - topInset();
        if (vw < 640) place({ top: vh - ch - 12, left: 12, docked: true });
        else if (below >= ch + GAP + 12) place({ top: b.top + b.height + GAP, left, docked: false });
        else if (above >= ch + GAP + 12) place({ top: b.top - ch - GAP, left, docked: false });
        else place({ top: vh - ch - 16, left: vw - cw - 16, docked: true });
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [open, step.target, place]);

  // Keyboard: arrows to move, Escape to leave.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") last ? close() : go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else return;
      e.preventDefault(); // the arrows would otherwise also scroll the page
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, last, go, close]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="no-print fixed inset-0 z-[90]">
      {/* Dim everything; the spotlight is a hole cut by its own shadow. */}
      <div className="absolute inset-0" onClick={(e) => e.stopPropagation()} style={box ? undefined : { background: "rgb(8 10 16 / 0.55)" }} />
      {box && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-xl ring-2 ring-[var(--accent)]"
          style={{ ...box, boxShadow: "0 0 0 9999px rgb(8 10 16 / 0.55)" }}
        />
      )}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-body"
        tabIndex={-1}
        className={cx("d-card absolute p-4 shadow-[var(--shadow-lg)] outline-none sm:p-5", card.docked && "max-h-[70svh] overflow-y-auto")}
        style={{ top: card.top, left: card.left, width: `min(${CARD_W}px, calc(100vw - 24px))` }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="d-eyebrow">
            {i + 1} of {TOUR_STEPS.length}
          </div>
          <button type="button" onClick={close} className="d-btn d-btn-quiet d-icon -mr-2 -mt-2" aria-label="Close the tour">
            <Icon name="x" size={16} />
          </button>
        </div>
        <h2 id="tour-title" className="mt-1 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-fg">
          {step.title}
        </h2>
        <div id="tour-body">
          <p className="mt-1.5 text-[0.84375rem] leading-relaxed text-fg-2">{step.body}</p>
          {step.doThis && (
            <p className="mt-3 flex gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-[0.8125rem] leading-snug text-fg">
              <Icon name="chevron-right" size={14} className="mt-[3px] shrink-0 text-[var(--accent-text)]" />
              <span>{step.doThis}</span>
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center gap-1" aria-hidden="true">
          {TOUR_STEPS.map((_, n) => (
            <span key={n} className={cx("h-1.5 flex-1 rounded-full", n <= i ? "bg-[var(--accent)]" : "bg-surface-3")} />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button type="button" onClick={close} className="d-btn d-btn-quiet d-btn-sm">
            {last ? "Close" : "Skip tour"}
          </button>
          <div className="flex gap-2">
            {i > 0 && (
              <button type="button" onClick={() => go(-1)} className="d-btn d-btn-sm">
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => (last ? close() : go(1))}
              className="d-btn d-btn-sm border-transparent bg-[var(--accent)] text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              {last ? "Finish" : i === 0 ? "Start" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
