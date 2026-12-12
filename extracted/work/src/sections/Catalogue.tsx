import { useEffect, useMemo, useState } from "react";
import { Section } from "../components/ui/Section";
import { Flipbook } from "./catalogue/Flipbook";
import { buildFaces } from "./catalogue/pages";
import { ArrowRightIcon, CloseIcon } from "../components/ui/icons";
import bookMockup from "../assets/forza-book-mockup.webp";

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
 * Photorealistic hardcover book mockup (promotional view).
 *
 * The book itself is a rendered image (public/forza-book-mockup.webp) — a true
 * 3D book with realistic spine, page edges, lighting and ground shadow, which
 * a pure-CSS mockup could not convincingly reproduce. The interactive shell
 * around it (decorative geometry, hover lift, click-to-open) is preserved so
 * the book still feels alive and is clearly the entry point to the reader.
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

        {/* ===== THE BOOK — a rendered photorealistic image =====
            Sized to match the previous mockup's footprint (max ~320px wide) so
            the section composition is unchanged. drop-shadow grounds it; the
            rounded corners + ring keep the edges crisp against the navy bg. */}
        <span className="relative z-10 block w-[260px] sm:w-[320px]">
          <img
            src={bookMockup}
            alt="Inside the Build — Forza Field Guide hardcover"
            width={900}
            height={1326}
            loading="lazy"
            draggable={false}
            className="block h-auto w-full select-none rounded-lg ring-1 ring-white/10 shadow-[0_42px_74px_-26px_rgba(0,0,0,.92)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          {/* subtle electric glow rim on hover */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-lg bg-electric/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
          />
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
          className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#0d0d0c] animate-forza-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Build field guide"
        >
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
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
          <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-center px-3 pb-6">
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
