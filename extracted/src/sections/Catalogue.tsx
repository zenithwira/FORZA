import { useEffect, useMemo, useState } from "react";
import { Section, SectionHeading } from "../components/ui/Section";
import { Flipbook } from "./catalogue/Flipbook";
import { buildFaces } from "./catalogue/pages";
import { ArrowRightIcon, CloseIcon } from "../components/ui/icons";

interface CatalogueProps {
  actions: {
    requestQuote: (data?: Record<string, unknown>) => void;
    showCollection: (filter: string) => void;
  };
}

export function Catalogue({ actions }: CatalogueProps) {
  const [face, setFace] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const faces = useMemo(
    () => buildFaces({ ...actions, goToFace: setFace }),
    [actions],
  );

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
      <Section id="catalogue" tone="navy" labelledBy="catalogue-title">
        <SectionHeading
          id="catalogue-title"
          dark
          title="Inside the game: the anatomy of a football."
          intro="An illustrated field guide to the materials, design choices and science behind the ball."
          className="mx-auto text-center"
        />
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open Inside the Game field guide"
            className="group relative mb-8 block rounded-sm text-left outline-offset-8 transition-transform duration-300 hover:-translate-y-2 focus-visible:outline"
          >
            <span
              aria-hidden
              className="absolute -right-3 top-2 h-[98%] w-4 rounded-r-md bg-[#d7dce4] shadow-[5px_8px_14px_rgba(0,0,0,.28)]"
            />
            <span
              aria-hidden
              className="absolute -right-1.5 top-1 h-[99%] w-3 rounded-r-sm bg-[#f4f5f7] shadow-[2px_4px_8px_rgba(0,0,0,.2)]"
            />
            <span className="relative block h-[280px] w-[210px] overflow-hidden rounded-r-md rounded-l-[3px] bg-deep shadow-[0_24px_48px_-18px_rgba(0,0,0,.8),inset_5px_0_8px_rgba(0,0,0,.25)] ring-1 ring-white/20 sm:h-[320px] sm:w-[240px]">
              <span className="absolute inset-0 origin-top-left scale-[0.5] sm:scale-[0.5715]">
                <span className="block h-[560px] w-[420px]">{faces[0]?.node}</span>
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 to-transparent"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10"
              />
            </span>
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.16em] text-white/65 transition-colors group-hover:text-white">
              Inside the Game · A FORZA Field Guide
            </span>
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-electric px-7 py-3 text-sm font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(20,121,232,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-electric-dark hover:shadow-[0_14px_28px_-10px_rgba(20,121,232,0.8)]"
          >
            Open Field Guide <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </Section>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#071225]/95 p-3 backdrop-blur-md animate-forza-modal sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Inside the Game field guide"
        >
          <div className="mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 py-2 sm:py-0">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
                Inside the Game · A FORZA Field Guide
              </p>
              <p className="mt-1 text-xs text-white/55">
                Discover what makes a football work
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
              aria-label="Close catalogue"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-center py-5">
            <Flipbook faces={faces} face={face} onFaceChange={setFace} />
          </div>
        </div>
      )}
    </>
  );
}
