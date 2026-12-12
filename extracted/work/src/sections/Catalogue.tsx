import { useEffect, useMemo, useState } from "react";
import { Section } from "../components/ui/Section";
import { Flipbook } from "./catalogue/Flipbook";
import { buildFaces } from "./catalogue/pages";
import { ArrowRightIcon, CloseIcon } from "../components/ui/icons";
import { Logo } from "../components/ui/Logo";

interface CatalogueProps {
  actions: {
    requestQuote: (data?: Record<string, unknown>) => void;
    showCollection: (filter: string) => void;
  };
}

const BANNER_ITEMS = [
  "FOOTBALL ANATOMY",
  "MATERIALS & CONSTRUCTION",
  "DESIGN & CUSTOMISATION",
  "QUALITY CONSIDERATIONS",
  "BUYER KNOWLEDGE",
];

function DiagonalBanner() {
  const items = [...BANNER_ITEMS, ...BANNER_ITEMS];
  return (
    <div
      aria-hidden
      className="forza-guide-banner absolute inset-x-0 bottom-0 z-20 overflow-hidden border-t border-white/10 bg-deep py-4"
    >
      <div className="forza-guide-banner-track flex w-max items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="tech flex items-center gap-4 whitespace-nowrap px-7 text-[11px] font-semibold uppercase tracking-[.22em] text-white/70"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-electric shadow-[0_0_12px_rgba(20,121,232,.8)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Realistic 3D hardcover book mockup (promotional view).
 *
 * Stability: the cover plane has a single, static rotateY transform — it never
 * re-projects on hover, which is what caused the on-screen jitter. Only the
 * whole book lifts slightly on hover (a separate wrapper). The cover content is
 * rendered at its natural size (no live scale()), and translateZ(0) +
 * backface-visibility force a stable compositor layer so edges and text do not
 * shimmer while the book is displayed.
 *
 * The book is built from: a raised spine block on the left, the front cover
 * (rotated to show depth), a thick stacked-pages block on the right with line
 * striations, and a soft ground shadow.
 */
function HardcoverBook({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open Inside the Build field guide"
      className="forza-book group relative block outline-offset-8 focus-visible:outline"
    >
      <span className="forza-book-lift relative block">
        {/* ===== decorative geometry behind the book ===== */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-16 z-0 h-52 w-52 rounded-full border border-electric/20 sm:h-64 sm:w-64"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-14 -left-10 z-0 h-36 w-36 rotate-12 border-2 border-electric/12 sm:h-44 sm:w-44"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-1/4 top-1/4 z-0 h-28 w-28 rounded-full bg-electric/10 blur-3xl"
        />

        {/* ===== the book body: spine + cover + page stack ===== */}
        <span className="relative block" style={{ perspective: "1600px" }}>
          {/* ground shadow (behind everything) */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-7 left-1/2 z-0 h-7 w-[78%] -translate-x-1/2 rounded-[50%] bg-black/45 blur-2xl"
          />

          {/* stacked pages block on the right (page edges with striations) */}
          <span
            aria-hidden
            className="absolute right-0 top-1/2 z-0 h-[96%] w-[26px] -translate-y-1/2 translate-x-[20px] rotate-[2deg] overflow-hidden rounded-r-[3px] bg-[#e9edf3] shadow-[8px_12px_24px_-8px_rgba(0,0,0,.5)]"
          >
            <span className="absolute inset-0 bg-[repeating-linear-gradient(90deg,#c8d0db_0,#c8d0db_1px,#f1f4f8_1px,#f1f4f8_3px)]" />
            <span className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-r from-[#aab4c2] to-transparent" />
            <span className="absolute inset-y-0 right-0 w-[4px] bg-gradient-to-l from-white/70 to-transparent" />
          </span>

          {/* raised spine block on the left (sits behind the cover, gives thickness) */}
          <span
            aria-hidden
            className="absolute left-0 top-1/2 z-0 h-[100%] w-[16px] -translate-y-1/2 -translate-x-[12px] rounded-l-[3px] bg-gradient-to-r from-[#02060f] via-[#06101f] to-[#0b1930] shadow-[-6px_10px_22px_-8px_rgba(0,0,0,.6)]"
          >
            <span className="absolute inset-y-3 left-1 w-px bg-white/10" />
            <span className="absolute inset-y-3 right-1 w-px bg-black/40" />
          </span>

          {/* ===== front cover (static rotateY, never re-projects on hover) ===== */}
          <span className="forza-book-cover relative z-10 block w-[230px] overflow-hidden rounded-r-md rounded-l-sm bg-deep text-left shadow-[0_34px_64px_-22px_rgba(0,0,0,.85),inset_8px_0_14px_rgba(0,0,0,.4),inset_-1px_0_0_rgba(255,255,255,.06)] ring-1 ring-white/10 sm:w-[268px]">
            {/* cover content at natural size (no live scale) */}
            <span className="relative block aspect-[420/560] w-full overflow-hidden">
              {/* cover lighting / geometry */}
              <span
                aria-hidden
                className="absolute -right-12 -top-14 h-44 w-44 rounded-full bg-electric/20 blur-3xl"
              />
              <span
                aria-hidden
                className="absolute -left-10 bottom-14 h-28 w-28 rotate-12 border border-electric/25"
              />
              <span
                aria-hidden
                className="absolute right-7 top-24 h-16 w-16 rounded-full border-2 border-electric/35"
              />

              {/* top row: logo + vol tag */}
              <span className="absolute left-6 top-6 flex w-[calc(100%-48px)] items-center justify-between">
                <Logo tone="light" className="h-6 w-auto" />
                <span className="tech text-[6.5px] font-bold uppercase tracking-[.2em] text-white/55">
                  Vol.01
                </span>
              </span>

              {/* center: title */}
              <span className="absolute left-6 top-1/2 w-[calc(100%-48px)] -translate-y-1/2">
                <span className="tech block text-[7.5px] font-bold uppercase tracking-[.24em] text-electric-soft">
                  A Field Guide
                </span>
                <span className="mt-2 block text-[34px] font-black uppercase leading-[0.92] tracking-tight text-white sm:text-[40px]">
                  Inside
                  <br />
                  the Build<span className="text-electric">.</span>
                </span>
              </span>

              {/* bottom row */}
              <span className="absolute bottom-5 left-6 right-6 flex items-end justify-between border-t border-white/15 pt-3">
                <span className="tech text-[6.5px] uppercase tracking-[.18em] text-white/45">
                  Forza Athletic Mfg.
                </span>
                <span className="tech text-[6.5px] uppercase tracking-[.18em] text-electric-soft">
                  Sialkot · PK
                </span>
              </span>
            </span>

            {/* gloss highlight across the cover */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/12"
            />
            {/* spine-edge shadow on the cover's left */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 to-transparent"
            />
          </span>
        </span>
      </span>
    </button>
  );
}

export function Catalogue({ actions }: CatalogueProps) {
  const [face, setFace] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const faces = useMemo(
    () => buildFaces({ ...actions, goToFace: setFace, closeReader: () => setIsOpen(false) }),
    [actions],
  );

  const openReader = () => {
    setFace(0);
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <Section
        id="catalogue"
        tone="navy"
        className="relative overflow-hidden pb-40 pt-32 lg:pb-48 lg:pt-44"
      >
        {/* editorial composition: text left, book right — generous spacing */}
        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* LEFT: editorial copy (decluttered) */}
          <div className="order-2 lg:order-1">
            <h2
              id="catalogue-title"
              className="text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-[5.5rem]"
            >
              Inside
              <br />
              the Build<span className="text-electric">.</span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              Discover the construction, materials and design decisions behind a
              football. A practical guide for brands, buyers and the people
              behind the game.
            </p>

            <div className="mt-10">
              <button
                type="button"
                onClick={openReader}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-electric px-7 py-3 text-sm font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_14px_30px_-10px_rgba(20,121,232,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric-dark hover:shadow-[0_18px_34px_-10px_rgba(20,121,232,0.85)]"
              >
                Open the Field Guide <ArrowRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* RIGHT: realistic 3D hardcover book mockup */}
          <div className="order-1 flex items-center justify-center py-8 lg:order-2 lg:py-12">
            <HardcoverBook onOpen={openReader} />
          </div>
        </div>

        {/* diagonal moving banner along the bottom */}
        <DiagonalBanner />
      </Section>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-deep/96 p-3 backdrop-blur-md animate-forza-modal sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Build field guide"
        >
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 py-2 sm:py-0">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[.12em] text-white">
                Inside the Build
              </p>
              <p className="mt-1 text-xs text-white/55">
                A Football Manufacturing Field Guide
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
              aria-label="Close field guide"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-center py-5">
            <Flipbook
              faces={faces}
              face={face}
              onFaceChange={setFace}
              onClose={() => setIsOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
