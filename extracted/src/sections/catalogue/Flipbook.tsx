import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowRightIcon } from "../../components/ui/icons";
import { cn } from "../../utils/cn";
import { PAGE_H, PAGE_W, type CatalogueFace } from "./pages";

interface FlipbookProps {
  faces: CatalogueFace[];
  face: number;
  onFaceChange: (face: number) => void;
}

const TURN_MS = 850;
const MAX_PAGE_W = 520;
const SPREAD_MIN_WIDTH = 720;

/** Spread index for a face: 0 = front cover, n = faces (2n-1, 2n), last = back cover. */
export const spreadOf = (face: number) => Math.ceil(face / 2);
export const faceOfSpread = (spread: number, last: number) =>
  spread <= 0 ? 0 : Math.min(2 * spread - 1, last);

function PageFace({
  face,
  scale,
  side,
}: {
  face: CatalogueFace;
  scale: number;
  side: "left" | "right";
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      <div
        style={{
          width: PAGE_W,
          height: PAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {face.node}
      </div>
      {/* paper shading toward the spine */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 w-[14%] from-black/[0.14] to-transparent",
          side === "right"
            ? "left-0 bg-gradient-to-r"
            : "right-0 bg-gradient-to-l",
        )}
      />
    </div>
  );
}

export function Flipbook({ faces, face, onFaceChange }: FlipbookProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [hostWidth, setHostWidth] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const turnTimer = useRef<number>(0);
  const pointer = useRef<{ x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const update = () => setHostWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(turnTimer.current), []);

  const last = faces.length - 1;
  const sheetCount = faces.length / 2;
  const spreadMode = hostWidth >= SPREAD_MIN_WIDTH;
  const pageW = Math.floor(
    spreadMode
      ? Math.min(hostWidth / 2, MAX_PAGE_W)
      : Math.min(hostWidth || PAGE_W, 440),
  );
  const pageH = Math.round((pageW * PAGE_H) / PAGE_W);
  const scale = pageW / PAGE_W;
  const spread = spreadOf(face);
  const lastSpread = sheetCount;

  // Any change of spread (buttons, swipe, keyboard or a jump from the contents page)
  // lets the sheets between the old and new spread turn; the one next to the spine
  // is lifted above the rest while it moves.
  const prevSpread = useRef(spread);
  useEffect(() => {
    const from = prevSpread.current;
    prevSpread.current = spread;
    if (from === spread) return;
    setTurning(spread > from ? spread - 1 : spread);
    window.clearTimeout(turnTimer.current);
    turnTimer.current = window.setTimeout(() => setTurning(null), TURN_MS);
  }, [spread]);

  const next = useCallback(() => {
    if (spreadMode)
      onFaceChange(faceOfSpread(Math.min(lastSpread, spread + 1), last));
    else onFaceChange(Math.min(last, face + 1));
  }, [spreadMode, onFaceChange, lastSpread, spread, last, face]);

  const prev = useCallback(() => {
    if (spreadMode) onFaceChange(faceOfSpread(Math.max(0, spread - 1), last));
    else onFaceChange(Math.max(0, face - 1));
  }, [spreadMode, onFaceChange, spread, last, face]);

  const atStart = spreadMode ? spread === 0 : face === 0;
  const atEnd = spreadMode ? spread === lastSpread : face === last;
  const indicator = spreadMode
    ? spread === 0
      ? `Page 1 of ${faces.length}`
      : spread === lastSpread
        ? `Page ${faces.length} of ${faces.length}`
        : `Pages ${2 * spread}–${2 * spread + 1} of ${faces.length}`
    : `Page ${face + 1} of ${faces.length}`;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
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
      if (dx < 0) next();
      else prev();
      return;
    }
    // A plain click on a page edge turns the page (spread view, mouse/pen only).
    if (
      spreadMode &&
      Math.abs(dx) < 6 &&
      Math.abs(dy) < 6 &&
      e.pointerType !== "touch"
    ) {
      const target = e.target as HTMLElement;
      if (target.closest("a,button,input,select,textarea")) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (e.clientX > rect.left + rect.width / 2) next();
      else prev();
    }
  };

  const visibleFaces = spreadMode
    ? new Set(
        spread === 0
          ? [0]
          : spread === lastSpread
            ? [last]
            : [2 * spread - 1, 2 * spread],
      )
    : new Set([face]);

  // --- layout ---
  const bookStyle: CSSProperties = spreadMode
    ? {
        width: pageW * 2,
        height: pageH,
        transform: `translateX(${spread === 0 ? -pageW / 2 : spread === lastSpread ? pageW / 2 : 0}px)`,
      }
    : { width: pageW, height: pageH };

  return (
    <div
      ref={hostRef}
      className="mx-auto w-full"
      style={{ maxWidth: MAX_PAGE_W * 2 }}
    >
      <div
        className={cn(
          "relative mx-auto select-none outline-offset-8",
          !spreadMode && "overflow-hidden",
        )}
        style={{ height: pageH + (spreadMode ? 24 : 0), touchAction: "pan-y" }}
        tabIndex={0}
        role="group"
        aria-roledescription="flipbook"
        aria-label="FORZA football catalogue. Use the left and right arrow keys to turn pages."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointer.current = null)}
      >
        {spreadMode ? (
          <div
            className="absolute left-1/2 top-0 transition-transform ease-in-out"
            style={{
              ...bookStyle,
              marginLeft: -pageW,
              transitionDuration: `${TURN_MS}ms`,
              perspective: pageW * 5,
              perspectiveOrigin: "50% 50%",
            }}
          >
            {/* soft table shadow */}
            <div
              aria-hidden
              className="absolute inset-x-6 -bottom-5 h-8 rounded-[50%] bg-black/50 blur-xl"
            />
            {Array.from({ length: sheetCount }, (_, i) => {
              const flipped = spread > i;
              const isTurning = turning === i;
              const z = isTurning
                ? 100
                : flipped
                  ? 10 + i
                  : 10 + (sheetCount - i);
              const front = faces[2 * i];
              const back = faces[2 * i + 1];
              return (
                <div
                  key={i}
                  className="absolute top-0"
                  style={{
                    left: pageW,
                    width: pageW,
                    height: pageH,
                    zIndex: z,
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                    transform: `rotateY(${flipped ? -180 : 0}deg)`,
                    transition: `transform ${TURN_MS}ms cubic-bezier(0.45, 0.05, 0.25, 1)`,
                    filter: isTurning
                      ? "drop-shadow(0 18px 24px rgba(0,0,0,0.35))"
                      : undefined,
                  }}
                >
                  <div
                    className={cn(
                      "absolute inset-0 overflow-hidden rounded-r-md shadow-[0_1px_0_rgba(0,0,0,0.12)]",
                    )}
                    style={{ backfaceVisibility: "hidden" }}
                    aria-hidden={!visibleFaces.has(2 * i)}
                    inert={!visibleFaces.has(2 * i)}
                    aria-label={front.label}
                  >
                    <PageFace face={front} scale={scale} side="right" />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-l-md"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    aria-hidden={!visibleFaces.has(2 * i + 1)}
                    inert={!visibleFaces.has(2 * i + 1)}
                    aria-label={back.label}
                  >
                    <PageFace face={back} scale={scale} side="left" />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="absolute left-1/2 top-0 overflow-hidden rounded-md shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)]"
            style={{ ...bookStyle, marginLeft: -pageW / 2 }}
          >
            <div
              className="flex h-full transition-transform ease-in-out"
              style={{
                width: pageW * faces.length,
                transform: `translateX(${-face * pageW}px)`,
                transitionDuration: "450ms",
              }}
            >
              {faces.map((f, i) => (
                <div
                  key={f.label}
                  className="relative h-full shrink-0"
                  style={{ width: pageW }}
                  aria-hidden={i !== face}
                  inert={i !== face}
                >
                  <PageFace
                    face={f}
                    scale={scale}
                    side={i % 2 === 0 ? "right" : "left"}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3 sm:gap-6">
        <button
          type="button"
          onClick={prev}
          disabled={atStart}
          aria-label="Previous page"
          className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-md border border-white/40 px-4 text-sm font-extrabold uppercase tracking-[0.06em] text-white transition-colors hover:bg-white hover:text-navy disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-white"
        >
          <ArrowRightIcon className="h-5 w-5 rotate-180" />
          <span className="hidden sm:inline">Previous</span>
        </button>
        <p
          role="status"
          aria-live="polite"
          className="tech min-w-[9.5rem] text-center text-sm text-white/80"
        >
          {indicator}
        </p>
        <button
          type="button"
          onClick={next}
          disabled={atEnd}
          aria-label="Next page"
          className="inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-md bg-electric px-4 text-sm font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(20,121,232,0.7)] transition-colors hover:bg-electric-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-electric"
        >
          <span className="hidden sm:inline">Next</span>
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export { SPREAD_MIN_WIDTH };
