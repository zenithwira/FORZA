import { useCallback, useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import { ArrowRightIcon } from "../../components/ui/icons";
import { PAGE_W, PAGE_H, type CatalogueFace } from "./pages";

interface FlipbookProps {
  faces: CatalogueFace[];
  face: number;
  onFaceChange: (face: number) => void;
  onClose?: () => void;
}

/**
 * Real page-flipping field guide, powered by StPageFlip (page-flip).
 *
 * Mirrors the reference flipbook at meridian-brown-theta.vercel.app/#catalogue:
 *  - a true 2-page LANDSCAPE spread on wide screens that collapses to a single
 *    PORTRAIT page on narrow ones (StPageFlip `usePortrait`),
 *  - rigid HARD covers as the first & last pages (the board does not curl),
 *  - soft interior pages that physically curl and cast real
 *    outer/inner/hard shadows as they turn,
 *  - the cover pages use the dark Forza navy; interior pages are white paper
 *    with a center gutter shadow.
 *
 * Each face's `node` is authored at a fixed 420×560 design canvas and scaled to
 * the live page size with a CSS transform, so the editorial layout is identical
 * to the previous reader regardless of viewport.
 */
export function Flipbook({ faces, face, onFaceChange, onClose }: FlipbookProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const pfRef = useRef<PageFlip | null>(null);
  // pagesRef holds the live DOM nodes StPageFlip will adopt.
  const pagesRef = useRef<HTMLDivElement[]>([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageCount, setPageCount] = useState(faces.length);
  const [isPortrait, setIsPortrait] = useState(false);
  const [bookSize, setBookSize] = useState({ w: 0, h: 0 });

  const isCover = (i: number) => i === 0 || i === faces.length - 1;

  /* ---------- size the book to the available stage ---------- */
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const update = () => {
      const availW = el.clientWidth;
      const availH = el.clientHeight;
      if (!availW || !availH) return;
      const portrait = availW < 720;
      setIsPortrait(portrait);
      // design canvas aspect
      const ratio = PAGE_W / PAGE_H; // 420/560 = 0.75
      let pageW: number;
      if (portrait) {
        pageW = Math.min(availW, availH * ratio);
      } else {
        // two pages side by side must fit width AND height
        const wByWidth = availW / 2;
        const wByHeight = availH * ratio;
        pageW = Math.min(wByWidth, wByHeight);
      }
      pageW = Math.max(180, Math.floor(pageW));
      const pageH = Math.round(pageW / ratio);
      setBookSize({ w: portrait ? pageW : pageW * 2, h: pageH });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- build the StPageFlip instance once pages exist ---------- */
  useEffect(() => {
    if (!hostRef.current || bookSize.w === 0) return;
    const pageW = isPortrait ? bookSize.w : bookSize.w / 2;
    const pageH = bookSize.h;

    const pf = new PageFlip(hostRef.current, {
      width: pageW,
      height: pageH,
      size: "stretch",
      maxWidth: Math.round(pageW * 1.1),
      minWidth: Math.round(pageW * 0.6),
      maxHeight: Math.round(pageH * 1.1),
      minHeight: Math.round(pageH * 0.6),
      drawShadow: true,
      flippingTime: 700,
      usePortrait: true,
      startZIndex: 5,
      autoSize: false,
      maxShadowOpacity: 0.5,
      showCover: true,
      mobileScrollSupport: false,
      useMouseEvents: true,
      clickEventForward: true,
      swipeDistance: 30,
      showPageCorners: true,
      disableFlipByClick: false,
    });

    // StPageFlip adopts the child .page elements already in the host.
    pf.loadFromHTML(pagesRef.current);
    setPageCount(pf.getPageCount());

    const onChange = (e: { data: number }) => {
      setPageIndex(e.data);
      onFaceChange(e.data);
    };
    pf.on("change", onChange);

    const onFlip = (e: { data: number }) => {
      setPageIndex(e.data);
    };
    pf.on("flip", onFlip);

    const onState = () => {
      // portrait/landscape transitions handled by library autoSize
      const rect = pf.getBoundsRect();
      setIsPortrait(rect.pageWidth * 2 > rect.width + 4);
    };
    pf.on("changeOrientation", onState);

    pfRef.current = pf;

    return () => {
      pf.off("change", onChange);
      pf.off("flip", onFlip);
      pf.off("changeOrientation", onState);
      pf.destroy();
      pfRef.current = null;
    };
    // rebuild when the book switches between portrait/landscape fundamentally
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookSize.w, bookSize.h, isPortrait]);

  /* ---------- external face control (cover/CTA navigation) ---------- */
  useEffect(() => {
    const pf = pfRef.current;
    if (!pf) return;
    const cur = pf.getCurrentPageIndex();
    if (cur !== face) {
      pf.turnToPage(face);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [face]);

  /* ---------- navigation ---------- */
  const next = useCallback(() => {
    pfRef.current?.flipNext();
  }, []);
  const prev = useCallback(() => {
    pfRef.current?.flipPrev();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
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

  const atStart = pageIndex <= 0;
  const atEnd = pageIndex >= pageCount - 1;
  const progress = pageCount <= 1 ? 0 : pageIndex / (pageCount - 1);

  const indicator = isPortrait
    ? pageIndex === 0
      ? "Cover"
      : pageIndex === pageCount - 1
        ? "Back cover"
        : `Page ${pageIndex} of ${pageCount - 1}`
    : pageIndex === 0
      ? "Cover"
      : pageIndex >= pageCount - 1
        ? "Back cover"
        : `Pages ${pageIndex}–${pageIndex + 1} of ${pageCount}`;

  const scale = bookSize.w > 0 ? (isPortrait ? bookSize.w : bookSize.w / 2) / PAGE_W : 1;

  /* ---------- center a lone cover/back-cover page in landscape ----------
   * With showCover, the front cover is the RIGHT page of spread 0 and the back
   * cover is the LEFT page of the final spread. Shifting the book by half a
   * page toward the opposite side brings that single page to center, matching
   * the reference. No offset in portrait (single pages already centered). */
  const halfPage = isPortrait ? 0 : bookSize.w / 4; // half of one page (bookW/2 / 2)
  const coverOffset =
    pageIndex <= 0 ? -halfPage : pageIndex >= pageCount - 1 ? halfPage : 0;

  return (
    <div
      className="mx-auto flex w-full max-w-[1180px] flex-col items-center"
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="group"
      aria-roledescription="page-turning book"
      aria-label="Inside the Build: A Football Manufacturing Field Guide. Use arrow keys or swipe to turn pages."
    >
      {/* stage that constrains the book height to the viewport */}
      <div
        ref={sceneRef}
        className="flex w-full items-center justify-center overflow-hidden"
        style={{ height: "min(70vh, 760px)", minHeight: 360 }}
      >
        {/* flip-offset: centers the single cover/back-cover page in landscape.
            With showCover, page 0 sits on the RIGHT and the last page on the
            LEFT of the spread, so we shift the whole book by ±half a page to
            bring that lone page to center. Mirrors the reference flipbook. */}
        <div
          className="forza-flip-offset transition-transform duration-500 ease-out"
          style={{
            transform: coverOffset
              ? `translateX(${coverOffset}px)`
              : undefined,
          }}
        >
          {/* StPageFlip host — the .page children below are adopted by the lib.
              We keep them rendered so React owns the content; StPageFlip just
              reparents them into its own structure on loadFromHTML. */}
          <div
            ref={hostRef}
            className="forza-stf-host relative"
            style={{ width: bookSize.w || undefined, height: bookSize.h || undefined }}
          >
            {faces.map((f, i) => (
              <div
                key={f.label}
                className={`page ${isCover(i) ? "forza-page-hard" : "forza-page-soft"}`}
                data-density={isCover(i) ? "hard" : "soft"}
                ref={(el) => {
                  if (el) pagesRef.current[i] = el;
                }}
              >
                <div className="page-inner relative h-full w-full overflow-hidden">
                  {/* fixed-canvas content, scaled to the live page */}
                  <div
                    className="absolute left-0 top-0 origin-top-left"
                    style={{
                      width: PAGE_W,
                      height: PAGE_H,
                      transform: `scale(${scale})`,
                    }}
                  >
                    {f.node}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* progress bar */}
      <div className="relative z-20 mx-auto mt-5 h-1 w-full max-w-[520px] overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-electric transition-all duration-300"
          style={{ width: `${Math.max(6, progress * 100)}%` }}
        />
      </div>

      <div className="relative z-20 mt-4 flex items-center justify-center gap-3 sm:gap-6">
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
