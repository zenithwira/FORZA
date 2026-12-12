import type { ReactNode } from "react";
import { Logo } from "../../components/ui/Logo";
import { ArrowRightIcon } from "../../components/ui/icons";
import { cn } from "../../utils/cn";

export const PAGE_W = 420;
export const PAGE_H = 560;

export interface CatalogueActions {
  requestQuote: (data?: Record<string, unknown>) => void;
  showCollection: (filter: string) => void;
  goToFace: (face: number) => void;
  closeReader?: () => void;
}
export interface CatalogueFace {
  label: string;
  node: ReactNode;
  cover?: boolean;
}

/* ---------- shared page furniture ---------- */

function Footer({ number, label }: { number: string; label: string }) {
  return (
    <div className="tech mt-3 flex items-center justify-between border-t border-[#e2e6ee] pt-3 text-[9px] uppercase tracking-[.22em] text-slate/80">
      <span className="font-semibold">FORZA / FIELD GUIDE</span>
      <span>{label}</span>
      <span className="font-bold text-navy">{number}</span>
    </div>
  );
}

function PageShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col bg-white px-8 pb-6 pt-7 text-navy",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="tech text-[9px] font-bold uppercase tracking-[.28em] text-electric-dark">
      {children}
    </p>
  );
}

function ChapterMasthead({
  num,
  kicker,
  title,
  lede,
}: {
  num: string;
  kicker: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <header className="border-b border-[#e2e6ee] pb-4">
      <div className="flex items-end justify-between">
        <Kicker>{kicker}</Kicker>
        <span className="tech text-[10px] font-bold tracking-[.2em] text-slate/70">
          CH. {num}
        </span>
      </div>
      <div className="mt-2 flex items-end gap-3">
        <span className="text-[64px] font-black leading-[0.8] tracking-tight text-electric">
          {num}
        </span>
        <h3 className="mb-1 text-[26px] font-extrabold leading-[1.02] tracking-tight">
          {title}
        </h3>
      </div>
      <p className="mt-3 max-w-[330px] text-[12.5px] leading-[1.6] text-slate">
        {lede}
      </p>
    </header>
  );
}

function Caption({ children }: { children: ReactNode }) {
  return (
    <p className="tech mt-2 text-[8.5px] uppercase tracking-[.18em] text-slate/70">
      {children}
    </p>
  );
}

/* ---------- technical illustrations (original vector art) ---------- */

function ExplodedBallDiagram() {
  return (
    <div className="relative mx-auto mt-4 h-[210px] w-full overflow-hidden rounded-xl bg-[#f4f7fb] ring-1 ring-[#e2e6ee]">
      <svg viewBox="0 0 320 210" className="absolute inset-0 h-full w-full">
        {/* guide rails */}
        <g stroke="#1479E8" strokeWidth="0.6" opacity="0.35" strokeDasharray="2 3">
          <line x1="40" y1="40" x2="280" y2="40" />
          <line x1="40" y1="105" x2="280" y2="105" />
          <line x1="40" y1="170" x2="280" y2="170" />
        </g>
        {/* outer cover (top layer) */}
        <g transform="translate(60 36)">
          <circle cx="30" cy="22" r="20" fill="#fff" stroke="#0B1930" strokeWidth="1.4" />
          <path d="M30 4 L46 14 L42 34 L18 34 L14 14 Z" fill="none" stroke="#0B1930" strokeWidth="1.1" />
          <circle cx="30" cy="22" r="3.4" fill="#1479E8" />
          <text x="62" y="20" fontFamily="IBM Plex Mono" fontSize="8" fill="#526174" letterSpacing="1.2">01 · OUTER COVER</text>
          <text x="62" y="31" fontFamily="IBM Plex Mono" fontSize="6.5" fill="#1479E8" letterSpacing="1">PU / PVC</text>
        </g>
        {/* panels */}
        <g transform="translate(120 36)">
          <path d="M30 2 L52 14 L46 38 L14 38 L8 14 Z" fill="none" stroke="#0B1930" strokeWidth="1.2" />
          <line x1="30" y1="2" x2="30" y2="38" stroke="#0B1930" strokeWidth="0.8" opacity="0.5" />
          <line x1="8" y1="14" x2="52" y2="14" stroke="#0B1930" strokeWidth="0.8" opacity="0.5" />
          <text x="62" y="20" fontFamily="IBM Plex Mono" fontSize="8" fill="#526174" letterSpacing="1.2">02 · PANELS</text>
          <text x="62" y="31" fontFamily="IBM Plex Mono" fontSize="6.5" fill="#1479E8" letterSpacing="1">32 / 18 / 14 / 8</text>
        </g>
        {/* backing layers */}
        <g transform="translate(180 36)">
          <rect x="6" y="6" width="48" height="32" rx="2" fill="#eef3fa" stroke="#0B1930" strokeWidth="0.9" />
          <rect x="11" y="11" width="38" height="22" rx="2" fill="#fff" stroke="#0B1930" strokeWidth="0.9" opacity="0.7" />
          <line x1="6" y1="22" x2="54" y2="22" stroke="#1479E8" strokeWidth="0.6" strokeDasharray="2 2" />
          <text x="62" y="20" fontFamily="IBM Plex Mono" fontSize="8" fill="#526174" letterSpacing="1.2">03 · BACKING</text>
          <text x="62" y="31" fontFamily="IBM Plex Mono" fontSize="6.5" fill="#1479E8" letterSpacing="1">POLYESTER</text>
        </g>
        {/* bladder */}
        <g transform="translate(60 102)">
          <ellipse cx="30" cy="22" rx="22" ry="18" fill="#fff" stroke="#0B1930" strokeWidth="1.3" />
          <ellipse cx="30" cy="22" rx="14" ry="11" fill="none" stroke="#1479E8" strokeWidth="0.8" opacity="0.6" />
          <circle cx="30" cy="22" r="2.4" fill="#1479E8" />
          <text x="62" y="20" fontFamily="IBM Plex Mono" fontSize="8" fill="#526174" letterSpacing="1.2">04 · BLADDER</text>
          <text x="62" y="31" fontFamily="IBM Plex Mono" fontSize="6.5" fill="#1479E8" letterSpacing="1">BUTYL / LATEX</text>
        </g>
        {/* valve */}
        <g transform="translate(160 102)">
          <rect x="14" y="10" width="32" height="24" rx="3" fill="#0B1930" />
          <circle cx="30" cy="22" r="5" fill="#1479E8" />
          <circle cx="30" cy="22" r="1.8" fill="#fff" />
          <text x="62" y="20" fontFamily="IBM Plex Mono" fontSize="8" fill="#526174" letterSpacing="1.2">05 · VALVE</text>
          <text x="62" y="31" fontFamily="IBM Plex Mono" fontSize="6.5" fill="#1479E8" letterSpacing="1">AIR INLET</text>
        </g>
        {/* assembled ball indicator */}
        <g transform="translate(230 102)">
          <circle cx="22" cy="22" r="18" fill="#0B1930" />
          <path d="M22 6 L34 14 L30 32 L14 32 L10 14 Z" fill="none" stroke="#fff" strokeWidth="1.1" />
          <circle cx="22" cy="22" r="2.2" fill="#1479E8" />
          <text x="0" y="52" fontFamily="IBM Plex Mono" fontSize="7" fill="#0B1930" letterSpacing="1.2" fontWeight="700">ASSEMBLED</text>
        </g>
      </svg>
      <Caption>Fig. 1 — Exploded construction study (illustrative)</Caption>
    </div>
  );
}

function MaterialGrid() {
  const items = [
    { code: "PU", name: "Polyurethane", note: "Soft touch, good print surface, common on performance balls.", tone: "from-[#1479E8]/15 to-[#1479E8]/5" },
    { code: "PVC", name: "Polyvinyl Chloride", note: "Durable, cost-effective, often used for training and recreation.", tone: "from-[#0B1930]/10 to-[#0B1930]/5" },
    { code: "BL", name: "Backing Layers", note: "Laminated fabric supports shape retention and tunes feel.", tone: "from-[#6fb0f7]/20 to-[#6fb0f7]/5" },
    { code: "BB", name: "Butyl Bladder", note: "Valued for air retention over longer periods.", tone: "from-[#1479E8]/15 to-[#1479E8]/5" },
    { code: "LB", name: "Latex Bladder", note: "Softer response and feel; may lose air faster than butyl.", tone: "from-[#0B1930]/10 to-[#0B1930]/5" },
  ];
  return (
    <div className="mt-4 grid grid-cols-2 gap-2.5">
      {items.map((it, i) => (
        <div
          key={it.code}
          className={cn(
            "relative overflow-hidden rounded-lg border border-[#e2e6ee] bg-gradient-to-br p-2.5",
            it.tone,
            i === 4 && "col-span-2",
          )}
        >
          <div className="flex items-baseline gap-2">
            <span className="text-[22px] font-black leading-none text-electric">
              {it.code}
            </span>
            <span className="tech text-[8px] uppercase tracking-[.16em] text-slate">
              {it.name}
            </span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-[1.5] text-slate">{it.note}</p>
        </div>
      ))}
    </div>
  );
}

function ConstructionMethodsDiagram() {
  const methods = [
    { code: "MS", name: "Machine Stitching", note: "Consistent, efficient; common for volume production.", lines: 6 },
    { code: "HS", name: "Hand Stitching", note: "Traditional craft; tighter seam control on premium builds.", lines: 8 },
    { code: "TB", name: "Thermal Bonding", note: "Panels heat-sealed for a smooth, near-seamless surface.", lines: 0 },
  ];
  return (
    <div className="mt-4 space-y-2.5">
      {methods.map((m) => (
        <div
          key={m.code}
          className="flex items-stretch gap-3 overflow-hidden rounded-lg border border-[#e2e6ee] bg-[#f7faff]"
        >
          <div className="flex w-[68px] shrink-0 flex-col items-center justify-center bg-navy text-white">
            <span className="text-[18px] font-black leading-none text-electric-soft">
              {m.code}
            </span>
            <span className="tech mt-1 px-1 text-center text-[6.5px] uppercase tracking-[.12em] text-white/65">
              Method
            </span>
          </div>
          <div className="flex flex-1 items-center gap-3 py-2 pr-3">
            <div className="flex-1">
              <p className="text-[12.5px] font-extrabold leading-tight text-navy">
                {m.name}
              </p>
              <p className="mt-0.5 text-[10.5px] leading-[1.45] text-slate">
                {m.note}
              </p>
            </div>
            <svg viewBox="0 0 60 36" className="h-9 w-14 shrink-0">
              {m.lines > 0 ? (
                Array.from({ length: m.lines }).map((_, k) => (
                  <line
                    key={k}
                    x1="4"
                    y1={3 + k * (30 / (m.lines - 1 || 1))}
                    x2="56"
                    y2={3 + k * (30 / (m.lines - 1 || 1))}
                    stroke="#0B1930"
                    strokeWidth="0.8"
                    strokeDasharray={m.code === "HS" ? "3 2" : "1.5 1.5"}
                  />
                ))
              ) : (
                <>
                  <rect x="4" y="4" width="52" height="28" rx="2" fill="none" stroke="#0B1930" strokeWidth="1" />
                  <path d="M4 18 Q30 6 56 18" fill="none" stroke="#1479E8" strokeWidth="1.2" />
                  <circle cx="30" cy="14" r="2" fill="#1479E8" />
                </>
              )}
            </svg>
          </div>
        </div>
      ))}
      <Caption>Fig. 2 — Joining methods (illustrative)</Caption>
    </div>
  );
}

function DesignLayout() {
  const geometries = [
    { name: "32-panel", note: "Classic hexagon + pentagon" },
    { name: "18-panel", note: "Curved, fewer seams" },
    { name: "14-panel", note: "Tighter surface" },
    { name: "8-panel", note: "Bold, large panels" },
  ];
  return (
    <div className="mt-4 grid grid-cols-5 gap-2.5">
      <div className="col-span-3 overflow-hidden rounded-lg border border-[#e2e6ee] bg-[#f4f7fb] p-3">
        <p className="tech text-[8px] uppercase tracking-[.2em] text-electric-dark">
          Panel Geometry
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {geometries.map((g) => (
            <div
              key={g.name}
              className="flex items-center gap-2 rounded-md bg-white px-2 py-1.5 ring-1 ring-[#e2e6ee]"
            >
              <span className="h-5 w-5 rounded-full bg-navy" />
              <div>
                <p className="text-[10px] font-extrabold leading-none text-navy">
                  {g.name}
                </p>
                <p className="mt-0.5 text-[8px] leading-tight text-slate">
                  {g.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="col-span-2 overflow-hidden rounded-lg border border-[#e2e6ee] bg-navy p-3 text-white">
        <p className="tech text-[8px] uppercase tracking-[.2em] text-electric-soft">
          Branding zones
        </p>
        <div className="relative mt-2 h-[120px] rounded-md bg-white">
          <div className="absolute inset-x-0 top-2 flex justify-center">
            <span className="rounded bg-electric px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider text-white">
              Logo
            </span>
          </div>
          <div className="absolute bottom-2 left-2">
            <span className="rounded border border-navy/40 px-1 py-0.5 text-[7px] font-bold uppercase tracking-wider text-navy">
              Art
            </span>
          </div>
          <div className="absolute bottom-2 right-2">
            <span className="rounded border border-navy/40 px-1 py-0.5 text-[7px] font-bold uppercase tracking-wider text-navy">
              Spec
            </span>
          </div>
          <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-electric/60" />
        </div>
        <p className="mt-2 text-[8.5px] leading-tight text-white/65">
          Colour, logo, graphic & spec placement must read clearly from every
          angle.
        </p>
      </div>
    </div>
  );
}

function QualityChecklist() {
  const items = [
    "Weight consistency",
    "Circumference",
    "Roundness",
    "Air retention",
    "Rebound consistency",
    "Surface & seam inspection",
    "Print quality",
  ];
  return (
    <div className="mt-4 grid grid-cols-2 gap-2">
      {items.map((it, i) => (
        <div
          key={it}
          className="flex items-center gap-2 rounded-md border border-[#e2e6ee] bg-[#f7faff] px-2.5 py-2"
        >
          <span className="tech flex h-6 w-6 shrink-0 items-center justify-center rounded bg-navy text-[10px] font-black text-electric-soft">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-[11px] font-bold leading-tight text-navy">
            {it}
          </span>
        </div>
      ))}
      <div className="col-span-2 rounded-md border border-dashed border-electric/40 bg-electric/5 px-3 py-2.5">
        <p className="text-[10.5px] leading-[1.5] text-slate">
          <span className="font-extrabold text-navy">Buyer note — </span>
          Agree criteria against a written specification and an approved
          reference sample. No test results or certifications are implied here.
        </p>
      </div>
    </div>
  );
}

function ProcessTimeline() {
  const steps = [
    "Product brief",
    "Design discussion",
    "Specification agreement",
    "Sample approval",
    "Production planning",
    "Inspection & finishing",
    "Packaging & dispatch",
  ];
  return (
    <ol className="mt-4 space-y-1.5">
      {steps.map((s, i) => (
        <li
          key={s}
          className="flex items-center gap-3 rounded-md border border-[#e2e6ee] bg-white px-3 py-1.5"
        >
          <span className="text-[18px] font-black leading-none text-electric">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-[#e2e6ee]" />
          <span className="text-[11.5px] font-bold text-navy">{s}</span>
          {i < steps.length - 1 && (
            <ArrowRightIcon className="h-3.5 w-3.5 text-slate/60" />
          )}
        </li>
      ))}
    </ol>
  );
}

/* ---------- cover & final pages ---------- */

function CoverFront() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-deep px-8 py-8 text-white">
      {/* decorative geometry */}
      <div
        aria-hidden
        className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-electric/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -left-16 bottom-24 h-40 w-40 rotate-12 border border-electric/30"
      />
      <div
        aria-hidden
        className="absolute right-10 top-32 h-24 w-24 rounded-full border-2 border-electric/40"
      />
      <div className="relative flex items-center justify-between">
        <Logo tone="light" className="h-10 w-auto" />
        <span className="tech text-[8.5px] font-bold uppercase tracking-[.24em] text-white/55">
          Vol. 01
        </span>
      </div>

      <div className="relative z-10 mt-14">
        <p className="tech text-[10px] font-bold uppercase tracking-[.28em] text-electric-soft">
          A Forza Manufacturing Field Guide
        </p>
        <h3 className="mt-4 text-[58px] font-black uppercase leading-[0.92] tracking-tight">
          Inside
          <br />
          the Build<span className="text-electric">.</span>
        </h3>
        <p className="mt-4 max-w-[260px] text-[13px] font-semibold leading-relaxed text-white/75">
          A Football Manufacturing Field Guide — materials, construction, design
          and the details behind the game.
        </p>
      </div>

      <div className="relative z-10 mt-auto flex items-end justify-between border-t border-white/15 pt-4">
        <div>
          <p className="tech text-[8.5px] uppercase tracking-[.2em] text-white/45">
            Published by
          </p>
          <p className="text-[11px] font-extrabold uppercase tracking-[.12em] text-white">
            Forza Athletic Mfg.
          </p>
        </div>
        <div className="text-right">
          <p className="tech text-[8.5px] uppercase tracking-[.2em] text-white/45">
            Edition
          </p>
          <p className="text-[11px] font-extrabold uppercase tracking-[.12em] text-electric-soft">
            Sialkot · PK
          </p>
        </div>
      </div>
    </div>
  );
}

function CoverBack({ actions }: { actions: CatalogueActions }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-deep px-8 py-8 text-center text-white">
      <div
        aria-hidden
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-electric/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -left-16 bottom-0 h-40 w-40 rotate-12 border border-electric/30"
      />
      <div
        aria-hidden
        className="absolute right-8 top-24 h-16 w-16 rounded-full border-2 border-electric/35"
      />
      <Logo tone="light" className="h-12 w-auto" />
      <p className="tech mt-8 text-[9.5px] uppercase tracking-[.28em] text-electric-soft">
        The final page
      </p>
      <h3 className="mt-3 text-[28px] font-black uppercase leading-[1.02] tracking-tight text-white">
        Every detail starts with a
        <span className="text-electric"> better brief.</span>
      </h3>
      <p className="mt-4 max-w-[260px] text-[12.5px] leading-relaxed text-white/70">
        A clear product brief helps buyers and manufacturers align on
        specifications, design, branding and expectations.
      </p>
      <button
        type="button"
        onClick={() => {
          actions.requestQuote();
          actions.closeReader?.();
        }}
        className="mt-7 inline-flex h-12 items-center gap-2 rounded-md bg-electric px-6 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_12px_26px_-10px_rgba(20,121,232,0.7)] transition-colors hover:bg-electric-dark"
      >
        Request a Quote <ArrowRightIcon className="h-4 w-4" />
      </button>
      <p className="tech mt-6 text-[8.5px] uppercase tracking-[.2em] text-white/45">
        Forza Athletic Manufacturing · Sialkot, Pakistan
      </p>
    </div>
  );
}

/* ---------- chapter page builders ---------- */

function Chapter01() {
  return (
    <PageShell>
      <ChapterMasthead
        num="01"
        kicker="Anatomy"
        title="The Anatomy of a Football"
        lede="A modern football is a layered object. Five components work together to deliver shape, feel, flight and durability."
      />
      <ExplodedBallDiagram />
      <ul className="mt-4 space-y-1.5 text-[11.5px] leading-relaxed text-slate">
        <li>
          <span className="font-bold text-navy">Outer cover — </span>
          the playing surface and the first point of contact.
        </li>
        <li>
          <span className="font-bold text-navy">Panels — </span>
          flat pieces cut and joined to form the sphere.
        </li>
        <li>
          <span className="font-bold text-navy">Backing layers — </span>
          laminated fabric that supports structure and feel.
        </li>
        <li>
          <span className="font-bold text-navy">Bladder — </span>
          holds the air and shapes the ball's response.
        </li>
        <li>
          <span className="font-bold text-navy">Valve — </span>
          the inlet that lets air in and keeps it in.
        </li>
      </ul>
      <Footer number="02" label="Anatomy" />
    </PageShell>
  );
}

function Chapter02() {
  return (
    <PageShell>
      <ChapterMasthead
        num="02"
        kicker="Materials"
        title="Materials Matter"
        lede="No material is universally superior. Each has characteristics that suit different briefs, price points and playing conditions."
      />
      <MaterialGrid />
      <p className="mt-3 text-[11px] leading-[1.55] text-slate">
        Material choice is a balance of touch, durability, print quality, water
        resistance and cost. The right answer depends on the intended use —
        match, training, recreational or promotional.
      </p>
      <Footer number="04" label="Materials" />
    </PageShell>
  );
}

function Chapter03() {
  return (
    <PageShell>
      <ChapterMasthead
        num="03"
        kicker="Construction"
        title="How Footballs Are Built"
        lede="Three common joining methods bring panels together. Each has its own process, appearance and use case."
      />
      <ConstructionMethodsDiagram />
      <p className="mt-3 text-[10.5px] leading-[1.5] text-slate">
        There is no single method for every brief. Construction is selected
        against performance targets, appearance, volume and budget.
      </p>
      <Footer number="06" label="Construction" />
    </PageShell>
  );
}

function Chapter04() {
  return (
    <PageShell>
      <ChapterMasthead
        num="04"
        kicker="Design"
        title="The Art of Football Design"
        lede="A striking graphic must wrap a curved surface. Panel geometry, colour, logo and print areas are designed together."
      />
      <DesignLayout />
      <p className="mt-3 text-[10.5px] leading-[1.5] text-slate">
        Custom artwork, brand colour and logo placement should read clearly
        from every angle and survive the seam pattern.
      </p>
      <Footer number="08" label="Design" />
    </PageShell>
  );
}

function Chapter05() {
  return (
    <PageShell>
      <ChapterMasthead
        num="05"
        kicker="Quality"
        title="Quality: What Buyers Should Know"
        lede="Quality is a set of agreed, measurable criteria — not a single rating. Define what matters before production."
      />
      <QualityChecklist />
      <Footer number="10" label="Quality" />
    </PageShell>
  );
}

function Chapter06() {
  return (
    <PageShell>
      <ChapterMasthead
        num="06"
        kicker="Process"
        title="From Brief to Finished Order"
        lede="A general manufacturing workflow — presented as a buyer's map, not proof of any specific production capability."
      />
      <ProcessTimeline />
      <Footer number="12" label="Process" />
    </PageShell>
  );
}

/* ---------- face registry ---------- */

export function buildFaces(actions: CatalogueActions): CatalogueFace[] {
  return [
    { label: "Front cover", cover: true, node: <CoverFront /> },
    { label: "The Anatomy of a Football", node: <Chapter01 /> },
    { label: "Materials Matter", node: <Chapter02 /> },
    { label: "How Footballs Are Built", node: <Chapter03 /> },
    { label: "The Art of Football Design", node: <Chapter04 /> },
    { label: "Quality: What Buyers Should Know", node: <Chapter05 /> },
    { label: "From Brief to Finished Order", node: <Chapter06 /> },
    { label: "Build With Clarity", cover: true, node: <CoverBack actions={actions} /> },
  ];
}
