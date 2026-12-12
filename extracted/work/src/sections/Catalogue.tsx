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
 * The whole book — spine, front cover and page-edge strip — lives inside ONE
 * rotated container (.forza-book-3d). The three pieces are butted flush against
 * the cover's left and right edges with NO offset gaps, so when the container
 * rotates they turn together as a single rigid object. The previous version
 * rotated only the cover while the spine and page strip sat beside it
 * un-rotated, which opened visible gaps and made the book look like it was
 * "falling apart".
 *
 * Stability: the rotation is static (no hover transition on the 3D container).
 * Only the .forza-book-lift wrapper translates on hover, so the cover plane
 * never re-projects. translateZ(0) + backface-visibility force a stable
 * compositor layer so edges and text do not shimmer.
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
          className="pointer-events-none absolute -right-14 -top-20 z-0 h-64 w-64 rounded-full border border-electric/20"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -left-12 z-0 h-44 w-44 rotate-12 border-2 border-electric/12"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-1/4 top-1/4 z-0 h-32 w-32 rounded-full bg-electric/10 blur-3xl"
        />

        {/* ground shadow — soft, offset & layered (realistic grounding) */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 left-1/2 z-0 h-9 w-[80%] -translate-x-1/2 translate-x-[8%] rounded-[50%] bg-black/45 blur-2xl"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-7 left-1/2 z-0 h-6 w-[68%] -translate-x-1/2 translate-x-[6%] rounded-[50%] bg-black/40 blur-xl"
        />

        {/* ===== THE BOOK — a convincing hardcover illusion =====
            The cover is the front face. The page block (fore-edge) is a flat
            strip skewed into a parallelogram so its top edge leans toward the
            spine — simulating the receding stack of pages. The spine is a
            flush left strip. The whole assembly rotates mildly (rotateY) for
            overall foreshortening. Page lines stay horizontal (correct for
            stacked sheets). A gutter shadow welds cover to page block. */}
        <span className="forza-book-3d relative inline-block">
          {/* ===== SPINE — flush against the cover's LEFT (bound) edge, with a
              convex-roll highlight to suggest curvature ===== */}
          <span
            aria-hidden
            className="absolute bottom-0 left-[-18px] top-0 z-0 w-[18px] overflow-hidden rounded-l-[3px] bg-gradient-to-r from-[#000308] via-[#050d1c] to-[#0c1c36] shadow-[-8px_14px_26px_-9px_rgba(0,0,0,.68)]"
          >
            {/* convex-roll highlight (spine curvature) */}
            <span className="absolute inset-y-0 left-1/2 w-[5px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent blur-[1px]" />
            <span className="absolute inset-y-4 left-1 w-px bg-white/10" />
            <span className="absolute inset-y-4 right-1 w-px bg-black/45" />
            {/* vertical brand text on the spine */}
            <span
              className="tech absolute left-1/2 top-1/2 whitespace-nowrap text-[7px] font-bold uppercase tracking-[.3em] text-white/45"
              style={{ transform: "translate(-50%,-50%) rotate(-90deg)" }}
            >
              FORZA · INSIDE THE BUILD
            </span>
          </span>

          {/* ===== HEAD EDGE — the page block's top face, a skewed parallelogram
              leaning back toward the spine, so the book reads as a 3D volume
              with a visible top (not just front + side). Shaded darker toward
              the spine, lighter at the fore-edge. ===== */}
          <span
            aria-hidden
            className="absolute left-[-14px] right-[-30px] top-[-9px] z-0 h-[12px] overflow-hidden rounded-t-[2px] bg-gradient-to-r from-[#7e8794] via-[#b6bdc8] to-[#dde2ea] shadow-[0_-2px_8px_-2px_rgba(0,0,0,.3)]"
            style={{ transform: "skewX(-16deg)", transformOrigin: "left center" }}
          >
            {/* page-thickness ticks (each = one sheet seen from the top) */}
            <span className="absolute inset-0 bg-[repeating-linear-gradient(90deg,#6b7480_0,#6b7480_1px,#e0e5ec_1px,#e0e5ec_4px)]" />
            {/* shading: darker near spine (left), lighter at fore-edge (right) */}
            <span className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
            {/* a soft cast shadow where the head edge meets the cover face */}
            <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-b from-black/35 to-transparent" />
          </span>

          {/* ===== PAGE BLOCK (fore-edge) — a skewed parallelogram leaning toward
              the spine, so it reads as a receding stack of pages. The page lines
              live in a COUNTER-skewed inner layer so they stay horizontal in
              screen space (correct for stacked sheets) while the block shape
              stays a parallelogram. ===== */}
          <span
            aria-hidden
            className="absolute right-[-30px] top-[2px] z-0 h-[calc(100%-4px)] w-[34px] overflow-hidden rounded-r-[4px] bg-gradient-to-r from-[#9aa3b1] via-[#cfd6df] to-[#f3f6fa] shadow-[10px_16px_30px_-10px_rgba(0,0,0,.5)]"
            style={{ transform: "skewY(-16deg)", transformOrigin: "left center" }}
          >
            {/* inner layer counter-skewed so the page lines read horizontal */}
            <span
              className="absolute inset-0"
              style={{ transform: "skewY(16deg)", transformOrigin: "left center" }}
            >
              {/* horizontal page lines (one per sheet) — crisp, readable bands */}
              <span className="absolute inset-0 bg-[repeating-linear-gradient(0deg,#7e8794_0,#7e8794_1px,#eef2f7_1px,#eef2f7_4px)]" />
              {/* spine-side (left) darkening — the gutter where pages meet binding */}
              <span className="absolute inset-y-0 left-0 w-[8px] bg-gradient-to-r from-[#5e6776]/85 to-transparent" />
              {/* outer-edge (right) light catch */}
              <span className="absolute inset-y-0 right-0 w-[4px] bg-gradient-to-l from-white/80 to-transparent" />
              {/* vertical lighting falloff — darker at top & bottom, brighter mid */}
              <span className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30" />
              {/* faint valley lines for realism */}
              <span className="absolute inset-x-0 top-1/3 h-px bg-[#7f8896]/50" />
              <span className="absolute inset-x-0 top-2/3 h-px bg-[#7f8896]/40" />
            </span>
          </span>

          {/* ===== FRONT COVER — the front face ===== */}
          <span className="forza-book-cover relative z-10 block w-[280px] overflow-hidden rounded-r-md rounded-l-sm bg-deep text-left shadow-[0_42px_74px_-26px_rgba(0,0,0,.92),inset_9px_0_16px_rgba(0,0,0,.42),inset_-1px_0_0_rgba(255,255,255,.06)] ring-1 ring-white/10 sm:w-[340px]">
            {/* cover content at natural size for the larger box */}
            <span className="relative block aspect-[420/560] w-full overflow-hidden">
              {/* cover lighting / geometry */}
              <span
                aria-hidden
                className="absolute -right-14 -top-16 h-52 w-52 rounded-full bg-electric/20 blur-3xl"
              />
              <span
                aria-hidden
                className="absolute -left-12 bottom-16 h-32 w-32 rotate-12 border border-electric/25"
              />
              <span
                aria-hidden
                className="absolute right-8 top-28 h-20 w-20 rounded-full border-2 border-electric/35"
              />

              {/* classic hardcover inset border frame */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-[14px] rounded-[2px] border border-white/15"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-[17px] rounded-[2px] border border-electric/20"
              />

              {/* top row: logo + vol tag */}
              <span className="absolute left-8 top-8 flex w-[calc(100%-64px)] items-center justify-between">
                <Logo tone="light" className="h-7 w-auto" />
                <span className="tech text-[8px] font-bold uppercase tracking-[.2em] text-white/55">
                  Vol.01
                </span>
              </span>

              {/* center: title */}
              <span className="absolute left-8 top-1/2 w-[calc(100%-64px)] -translate-y-1/2">
                <span className="tech block text-[9px] font-bold uppercase tracking-[.24em] text-electric-soft">
                  A Field Guide
                </span>
                <span className="mt-2 block text-[42px] font-black uppercase leading-[0.92] tracking-tight text-white sm:text-[50px]">
                  Inside
                  <br />
                  the Build<span className="text-electric">.</span>
                </span>
              </span>

              {/* bottom row */}
              <span className="absolute bottom-6 left-8 right-8 flex items-end justify-between border-t border-white/15 pt-3">
                <span className="tech text-[8px] uppercase tracking-[.18em] text-white/45">
                  Forza Athletic Mfg.
                </span>
                <span className="tech text-[8px] uppercase tracking-[.18em] text-electric-soft">
                  Sialkot · PK
                </span>
              </span>
            </span>

            {/* top board-edge highlight (the hardcover board catching light) */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            {/* diagonal gloss sweep across the cover */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-white/14"
            />
            {/* spine-edge shadow on the cover's left (bound edge) */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 to-transparent"
            />
            {/* gutter shadow on the cover's right edge — welds the cover to the
                page block so they read as bound together, not two stickers. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/35 to-transparent"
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
        className="relative overflow-hidden pb-28 pt-16 lg:pb-32 lg:pt-20"
      >
        {/* editorial composition: text left, book right */}
        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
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
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              Discover the construction, materials and design decisions behind a
              football. A practical guide for brands, buyers and the people
              behind the game.
            </p>

            <div className="mt-7">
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
          <div className="order-1 flex items-center justify-center py-2 lg:order-2 lg:py-3">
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
