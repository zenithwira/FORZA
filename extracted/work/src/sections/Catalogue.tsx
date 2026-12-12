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
  // Duplicate the items so the marquee loops seamlessly.
  const items = [...BANNER_ITEMS, ...BANNER_ITEMS];
  return (
    <div
      aria-hidden
      className="forza-guide-banner absolute inset-x-0 bottom-0 z-20 overflow-hidden border-t border-white/10 bg-deep py-3"
    >
      <div className="forza-guide-banner-track flex w-max items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="tech flex items-center gap-4 whitespace-nowrap px-6 text-[11px] font-bold uppercase tracking-[.22em] text-white/70"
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
 * The 3D hardcover book mockup shown on the right of the promotional section.
 * Built entirely from layered CSS shapes — front cover, spine, page edges and
 * shadows. Clicking it opens the reader.
 */
function HardcoverBook({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open Inside the Build field guide"
      className="forza-book group relative block outline-offset-8 transition-transform duration-500 ease-out hover:-translate-y-1.5 focus-visible:outline"
    >
      {/* FREE GUIDE burst */}
      <span
        aria-hidden
        className="absolute -left-3 top-6 z-30 inline-flex h-16 w-16 rotate-[-12deg] items-center justify-center rounded-full bg-electric text-center text-[9px] font-black uppercase leading-tight tracking-[.08em] text-white shadow-[0_8px_18px_-4px_rgba(20,121,232,.7)] ring-2 ring-white/30 sm:-left-5 sm:top-8 sm:h-[72px] sm:w-[72px]"
      >
        Free
        <br />
        Guide
      </span>

      {/* decorative geometry behind the book */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-10 z-0 h-44 w-44 rounded-full border border-electric/25 sm:h-56 sm:w-56"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-6 z-0 h-32 w-32 rotate-12 border-2 border-electric/15 sm:h-40 sm:w-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-1/3 z-0 h-24 w-24 rounded-full bg-electric/10 blur-2xl"
      />

      {/* page-stack thickness (right edge) */}
      <span
        aria-hidden
        className="absolute right-[-14px] top-2 z-0 h-[calc(100%-16px)] w-[16px] -skew-y-[2deg] rounded-r-sm bg-gradient-to-r from-[#c4ccd8] via-[#dde3eb] to-[#eef1f5] shadow-[6px_10px_22px_-6px_rgba(0,0,0,.55)]"
      />
      <span
        aria-hidden
        className="absolute right-[-8px] top-3 z-0 h-[calc(100%-22px)] w-[8px] -skew-y-[2deg] rounded-r-sm bg-[#f3f5f8] shadow-[3px_6px_12px_-4px_rgba(0,0,0,.4)]"
      />

      {/* spine (left edge) */}
      <span
        aria-hidden
        className="absolute left-0 top-0 z-20 h-full w-[10px] rounded-l-sm bg-gradient-to-r from-[#040a17] to-[#0b1930] shadow-[inset_-2px_0_4px_rgba(0,0,0,.6)]"
      />
      <span
        aria-hidden
        className="absolute left-[10px] top-0 z-20 h-full w-[3px] bg-gradient-to-r from-white/15 to-transparent"
      />

      {/* front cover */}
      <span className="forza-book-cover relative z-10 ml-[10px] block w-[230px] overflow-hidden rounded-r-md rounded-l-sm bg-deep text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,.85),inset_6px_0_12px_rgba(0,0,0,.35)] ring-1 ring-white/15 sm:w-[270px]">
        {/* cover content (compact front-cover composition) */}
        <span className="relative block aspect-[420/560] w-full">
          <span
            aria-hidden
            className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-electric/25 blur-3xl"
          />
          <span
            aria-hidden
            className="absolute -left-8 bottom-16 h-24 w-24 rotate-12 border border-electric/30"
          />
          <span
            aria-hidden
            className="absolute right-6 top-24 h-16 w-16 rounded-full border-2 border-electric/40"
          />
          <span className="absolute left-6 top-6 flex w-[calc(100%-48px)] items-center justify-between">
            <Logo tone="light" className="h-6 w-auto" />
            <span className="tech text-[6.5px] font-bold uppercase tracking-[.2em] text-white/55">
              Vol.01
            </span>
          </span>
          <span className="absolute left-6 top-1/2 w-[calc(100%-48px)] -translate-y-1/2">
            <span className="tech block text-[7.5px] font-bold uppercase tracking-[.24em] text-electric-soft">
              A Forza Field Guide
            </span>
            <span className="mt-2 block text-[34px] font-black uppercase leading-[0.92] tracking-tight text-white sm:text-[40px]">
              Inside
              <br />
              the Build<span className="text-electric">.</span>
            </span>
            <span className="mt-2 block max-w-[180px] text-[9px] font-semibold leading-snug text-white/70">
              A Football Manufacturing Field Guide
            </span>
          </span>
          <span className="absolute bottom-5 left-6 right-6 flex items-end justify-between border-t border-white/15 pt-3">
            <span className="tech text-[6.5px] uppercase tracking-[.18em] text-white/45">
              Forza Athletic Mfg.
            </span>
            <span className="tech text-[6.5px] uppercase tracking-[.18em] text-electric-soft">
              Sialkot · PK
            </span>
          </span>
        </span>
        {/* gloss highlight */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/10"
        />
      </span>

      {/* ground shadow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-1/2 z-0 h-6 w-[80%] -translate-x-1/2 rounded-[50%] bg-black/40 blur-xl"
      />

      {/* hover hint */}
      <span className="tech absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[.18em] text-white/55 transition-colors group-hover:text-white">
        Tap to open · 8 pages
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
      <Section id="catalogue" tone="navy" className="relative overflow-hidden pb-28 pt-20 lg:pb-32 lg:pt-24">
        {/* editorial composition: text left, book right */}
        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* LEFT: editorial copy */}
          <div className="order-2 lg:order-1">
            <p className="tech text-[11px] font-bold uppercase tracking-[.28em] text-electric-soft">
              A Forza Manufacturing Field Guide
            </p>
            <h2
              id="catalogue-title"
              className="mt-4 text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-[5.5rem]"
            >
              Inside
              <br />
              the Build<span className="text-electric">.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
              Discover the construction, materials and design decisions behind a
              football. A practical guide for brands, buyers and the people
              behind the game.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
              Understand what goes into building the game — from the initial
              brief to the finished product.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openReader}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-electric px-7 py-3 text-sm font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_14px_30px_-10px_rgba(20,121,232,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric-dark hover:shadow-[0_18px_34px_-10px_rgba(20,121,232,0.85)]"
              >
                Open the Field Guide <ArrowRightIcon className="h-5 w-5" />
              </button>
              <span className="tech text-[11px] uppercase tracking-[.2em] text-white/45">
                8 pages · ~3 min read
              </span>
            </div>

            {/* mini chapter index */}
            <ul className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[12px] text-white/55">
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">01</span> Anatomy</li>
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">02</span> Materials</li>
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">03</span> Construction</li>
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">04</span> Design</li>
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">05</span> Quality</li>
              <li className="flex items-center gap-2"><span className="tech text-electric-soft">06</span> Process</li>
            </ul>
          </div>

          {/* RIGHT: 3D hardcover book mockup */}
          <div className="order-1 flex items-center justify-center lg:order-2">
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
                Inside the Build · A FORZA Field Guide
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
