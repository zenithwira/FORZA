import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowRightIcon } from "../../components/ui/icons";
import { PAGE_H, PAGE_W, type CatalogueFace } from "./pages";

interface FlipbookProps {
  faces: CatalogueFace[];
  face: number;
  onFaceChange: (face: number) => void;
  onClose?: () => void;
}

const MAX_PAGE_W = 520;
const SPREAD_MIN_WIDTH = 760;

/**
 * Spread model:
 *  - spread 0  -> cover only (faces[0])
 *  - spread i (1..lastSpread-1) -> faces[2i-1], faces[2i]
 *  - lastSpread -> back cover only (faces[last])
 *
 * We use a *stable* crossfade + horizontal slide transition between spreads.
 * We deliberately AVOID rotating text layers in 3D during the turn — that was
 * the root cause of the original text-distortion glitch. Each visible page is
 * rendered at a fixed scale and never re-projected mid-animation, so text
 * stays crisp at every frame.
 */
export const spreadOf = (face: number) => {
  if (face <= 0) return 0;
  return Math.ceil(face / 2);
};

const facesForSpread = (
  spread: number,
  last: number,
  lastSpread: number,
): number[] => {
  if (spread <= 0) return [0];
  if (spread >= lastSpread) return [last];
  return [2 * spread - 1, 2 * spread];
};

export function Flipbook({ faces, face, onFaceChange, onClose }: FlipbookProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number; id: number } | null>(null);
  const [hostWidth, setHostWidth] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => setHostWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const last = faces.length - 1;
  const spreadMode = hostWidth >= SPREAD_MIN_WIDTH;
  const pageW = Math.floor(
    spreadMode
      ? Math.min(hostWidth / 2, MAX_PAGE_W)
      : Math.min(hostWidth || PAGE_W, 440),
  );
  const pageH = Math.round((pageW * PAGE_H) / PAGE_W);
  const spread = spreadOf(face);
  const lastSpread = Math.ceil(last / 2);

  const goto = useCallback(
    (nextSpread: number, dir: 1 | -1) => {
      const clamped = Math.max(0, Math.min(lastSpread, nextSpread));
      const targetFace =
        clamped === 0
          ? 0
          : clamped === lastSpread
            ? last
            : 2 * clamped - 1;
      setDirection(dir);
      onFaceChange(targetFace);
    },
    [lastSpread, last, onFaceChange],
  );

  const next = useCallback(
    () => goto(spread + 1, 1),
    [goto, spread],
  );
  const prev = useCallback(
    () => goto(spread - 1, -1),
    [goto, spread],
  );

  const atStart = spread === 0;
  const atEnd = spread === lastSpread;

  const indicator = spreadMode
    ? spread === 0
      ? `Cover · ${faces.length} pages`
      : spread === lastSpread
        ? `Back cover · ${faces.length} pages`
        : `Pages ${2 * spread}–${2 * spread + 1} of ${faces.length}`
    : `Page ${face + 1} of ${faces.length}`;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "Escape" && onClose) {
      e.preventDefault();
      onClose();
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointer.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      dx < 0 ? next() : prev();
      return;
    }
    if (spreadMode && Math.abs(dx) < 6 && Math.abs(dy) < 6 && e.pointerType !== "touch") {
      if ((e.target as HTMLElement).closest("button,a,input")) return;
      const rect = e.currentTarget.getBoundingClientRect();
      e.clientX > rect.left + rect.width / 2 ? next() : prev();
    }
  };

  const visible = spreadMode
    ? facesForSpread(spread, last, lastSpread)
    : [Math.min(face, last)];

  const bookWidth = pageW * (spreadMode ? visible.length : 1);

  // Progress as fraction of the journey across spreads.
  const progress = lastSpread === 0 ? 0 : spread / lastSpread;

  return (
    <div ref={hostRef} className="mx-auto w-full" style={{ maxWidth: MAX_PAGE_W * 2 }}>
      <div
        className="relative mx-auto flex items-center justify-center outline-offset-8"
        style={{ height: pageH + 24, touchAction: "pan-y" }}
        tabIndex={0}
        role="group"
        aria-roledescription="page-turning book"
        aria-label="Inside the Build: A Football Manufacturing Field Guide. Use arrow keys or swipe to turn pages."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointer.current = null)}
      >
        {/* book "stage" with spine shadow + page depth on the right */}
        <div
          className="relative"
          style={{ width: bookWidth, height: pageH }}
        >
          {/* page-stack thickness on the right edge (decorative, no text) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-r-[3px] bg-gradient-to-r from-[#cdd6e2] to-[#e7edf4] shadow-[6px_10px_18px_-6px_rgba(0,0,0,.45)]"
            style={{ left: bookWidth - 2, width: 14, height: pageH - 18 }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-r-[2px] bg-[#f3f5f8] shadow-[3px_6px_10px_-4px_rgba(0,0,0,.35)]"
            style={{ left: bookWidth - 1, width: 8, height: pageH - 30 }}
          />

          {/* The active spread. Keyed by spread so each turn re-mounts cleanly
              and plays a short crossfade+slide. No 3D rotation is applied to
              the text layers, so text stays crisp. */}
          <div
            key={`spread-${spread}`}
            className={
              "forza-page-turn absolute inset-0 flex overflow-hidden rounded-[3px] bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,.7)] ring-1 ring-black/10 " +
              (direction === 1 ? "forza-page-turn-next" : "forza-page-turn-prev")
            }
            style={{ width: bookWidth, height: pageH }}
          >
            {visible.map((index, i) => (
              <div
                key={faces[index].label}
                className="relative h-full shrink-0 overflow-hidden bg-white"
                style={{ width: pageW }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    width: PAGE_W,
                    height: PAGE_H,
                    transform: `scale(${pageW / PAGE_W})`,
                    transformOrigin: "top left",
                  }}
                >
                  {faces[index].node}
                </div>
                {/* inner gutter shadow */}
                <div
                  aria-hidden
                  className={
                    "pointer-events-none absolute inset-y-0 w-[5%] " +
                    (spreadMode
                      ? i === 0
                        ? "right-0 bg-gradient-to-l from-black/12 to-transparent"
                        : "left-0 bg-gradient-to-r from-black/12 to-transparent"
                      : "right-0 bg-gradient-to-l from-black/10 to-transparent")
                  }
                />
              </div>
            ))}
            {/* centre spine for two-page spreads */}
            {spreadMode && visible.length === 2 && (
              <div
                aria-hidden
                className="absolute inset-y-0 left-1/2 z-10 w-px bg-black/15 shadow-[0_0_12px_3px_rgba(0,0,0,.10)]"
              />
            )}
          </div>
        </div>
      </div>

      {/* progress bar */}
      <div className="mx-auto mt-4 h-1 w-full max-w-[520px] overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-electric transition-all duration-300"
          style={{ width: `${Math.max(6, progress * 100)}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={prev}
          disabled={atStart}
          aria-label="Previous page"
          className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-white/40 px-4 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-navy disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRightIcon className="h-5 w-5 rotate-180" />
          <span className="hidden sm:inline">Previous</span>
        </button>
        <p
          role="status"
          aria-live="polite"
          className="tech min-w-[12rem] text-center text-xs text-white/75"
        >
          {indicator}
        </p>
        <button
          type="button"
          onClick={next}
          disabled={atEnd}
          aria-label="Next page"
          className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md bg-electric px-4 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-electric-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span>
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export { SPREAD_MIN_WIDTH };
