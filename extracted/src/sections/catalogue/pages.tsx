import type { ReactNode } from "react";
import { Logo } from "../../components/ui/Logo";
import { ArrowRightIcon } from "../../components/ui/icons";
import { images } from "../../data/images";
import { products, teamwearItems } from "../../data/products";
import { cn } from "../../utils/cn";

/** Logical size every catalogue page is designed at. The flipbook scales it to fit. */
export const PAGE_W = 420;
export const PAGE_H = 560;

export interface CatalogueActions {
  requestQuote: (data?: Record<string, unknown>) => void;
  showCollection: (filter: string) => void;
  goToFace: (face: number) => void;
}

export interface CatalogueFace {
  label: string;
  node: ReactNode;
  /** covers are dark and carry no page number */
  cover?: boolean;
}

function PageShell({
  children,
  number,
  className,
}: {
  children: ReactNode;
  number: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col bg-white px-8 pb-6 pt-8 text-navy",
        className,
      )}
    >
      <div className="min-h-0 flex-1">{children}</div>
      <div
        className={cn(
          "tech mt-3 flex items-center justify-between border-t border-line pt-3 text-[11px] text-slate",
          number % 2 === 0 && "flex-row-reverse",
        )}
      >
        <span className="font-medium tracking-wider">FORZA</span>
        <span>{String(number).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[26px] font-extrabold leading-[1.1] tracking-tight">
      {children}
    </h3>
  );
}

function Bar() {
  return (
    <span
      aria-hidden
      className="mb-4 block h-[3px] w-10 -skew-x-[14deg] bg-electric"
    />
  );
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 border-t border-line py-2">
      <dt className="tech w-[72px] shrink-0 pt-0.5 text-[10.5px] uppercase tracking-wider text-slate">
        {label}
      </dt>
      <dd className="text-[13px] font-semibold leading-snug">{children}</dd>
    </div>
  );
}

function ProductPage({ index, number }: { index: number; number: number }) {
  const p = products[index];
  return (
    <PageShell number={number}>
      <div className="flex h-[200px] items-center justify-center rounded-lg bg-ice">
        <img
          src={p.image}
          alt={p.imageAlt}
          width={800}
          height={800}
          draggable={false}
          className="h-full w-auto object-contain mix-blend-multiply"
        />
      </div>
      <h3 className="mt-4 text-[24px] font-extrabold leading-tight">
        {p.collectionLabel}
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate">
        {p.summary}
      </p>
      <dl className="mt-3">
        <SpecRow label="Use">{p.intendedUse}</SpecRow>
        <SpecRow label="Build">{p.construction}</SpecRow>
        <SpecRow label="Sizes">{p.sizes.join(" · ")}</SpecRow>
        <SpecRow label="Colours">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {p.colours.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-1.5 text-[12px]"
              >
                <span
                  aria-hidden
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ background: c.hex }}
                />
                {c.name}
              </span>
            ))}
          </span>
        </SpecRow>
      </dl>
    </PageShell>
  );
}

function CoverFront() {
  return (
    <div className="on-dark relative isolate flex h-full flex-col justify-between overflow-hidden bg-deep px-9 py-10 text-white">
      <img
        src={images.hero}
        alt=""
        draggable={false}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_50%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-deep/90 via-deep/55 to-deep/95"
      />
      <Logo tone="light" className="h-14 w-auto self-start" />
      <div>
        <span
          aria-hidden
          className="mb-5 block h-[3px] w-14 -skew-x-[14deg] bg-electric"
        />
        <h3 className="text-[40px] font-extrabold uppercase leading-[1.02] tracking-tight">
          Football
          <span className="block text-electric-soft">Catalogue</span>
        </h3>
        <p className="mt-4 text-sm font-bold uppercase tracking-wide text-white/80">
          Engineered for the game.
          <br />
          Built for performance.
        </p>
      </div>
    </div>
  );
}

function CoverBack({ actions }: { actions: CatalogueActions }) {
  return (
    <div className="on-dark relative flex h-full flex-col items-center justify-center overflow-hidden bg-deep px-9 text-center text-white">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/20 blur-3xl"
      />
      <Logo tone="light" className="h-16 w-auto" />
      <h3 className="mt-8 text-[30px] font-extrabold uppercase leading-[1.05] tracking-tight">
        Ready to build
        <span className="block text-electric-soft">your football?</span>
      </h3>
      <p className="mt-4 max-w-[280px] text-sm leading-relaxed text-white/75">
        Share your product, quantity and branding needs and we will reply in
        writing.
      </p>
      <button
        type="button"
        onClick={() => actions.requestQuote()}
        className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-electric px-7 text-sm font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-10px_rgba(20,121,232,0.7)] transition-colors hover:bg-electric-dark"
      >
        Request a Quote
        <ArrowRightIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

const construction = [
  [
    "Cover",
    "Synthetic PU or PVC, chosen for feel, grip, water resistance and print quality.",
  ],
  [
    "Panels",
    "The classic 32-panel layout, or fewer, larger panels for a smoother surface.",
  ],
  [
    "Lining",
    "Laminated fabric layers that set shape retention, rebound and feel.",
  ],
  [
    "Bladder",
    "Butyl for air retention, latex for a softer response. Valve area reinforced.",
  ],
] as const;

const joining = [
  ["Machine-stitched", "Durable and cost-efficient"],
  ["Hand-stitched", "Reinforced seams, classic feel"],
  ["Thermally bonded", "Smooth seams, low water uptake"],
] as const;

export function buildFaces(actions: CatalogueActions): CatalogueFace[] {
  const goStudio = () => {
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  };

  return [
    { label: "Front cover", cover: true, node: <CoverFront /> },
    {
      label: "Football collection overview",
      node: (
        <PageShell number={2}>
          <Bar />
          <PageTitle>The football collection</PageTitle>
          <p className="mt-3 text-[13px] leading-relaxed text-slate">
            Five collections built around how the ball will be used, each with a
            clear specification path from size and colour to customization.
          </p>
          <ul className="mt-5">
            {products.map((p, i) => (
              <li key={p.id} className="border-t border-line">
                <button
                  type="button"
                  onClick={() => actions.goToFace(i + 2)}
                  className="flex w-full items-center gap-3 py-2.5 text-left hover:text-electric-dark"
                >
                  <img
                    src={p.image}
                    alt=""
                    width={56}
                    height={56}
                    draggable={false}
                    className="h-12 w-12 shrink-0 rounded bg-ice object-cover mix-blend-multiply"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-extrabold">
                      {p.collectionLabel}
                    </span>
                    <span className="block truncate text-[12px] text-slate">
                      {p.intendedUse}
                    </span>
                  </span>
                  <span className="tech text-[11px] text-slate">
                    {String(i + 3).padStart(2, "0")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </PageShell>
      ),
    },
    ...[0, 1, 2, 3, 4].map((i) => ({
      label: products[i].collectionLabel,
      node: <ProductPage index={i} number={i + 3} />,
    })),
    {
      label: "Football construction and materials",
      node: (
        <PageShell number={8}>
          <div className="relative h-[130px] overflow-hidden rounded-lg">
            <img
              src={images.construction}
              alt="Close-up of stitched football panels"
              width={1200}
              height={900}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="mt-4 text-[24px] font-extrabold leading-tight">
            Construction & materials
          </h3>
          <dl className="mt-2">
            {construction.map(([name, text]) => (
              <SpecRow key={name} label={name}>
                <span className="font-medium text-slate">{text}</span>
              </SpecRow>
            ))}
          </dl>
          <p className="tech mt-1 border-t border-line pt-2 text-[10.5px] uppercase tracking-wider text-slate">
            Joining methods
          </p>
          <ul className="mt-1 space-y-0.5 text-[12.5px]">
            {joining.map(([name, text]) => (
              <li key={name}>
                <strong className="font-extrabold">{name}</strong>
                <span className="text-slate"> — {text}</span>
              </li>
            ))}
          </ul>
        </PageShell>
      ),
    },
    {
      label: "Customization options",
      node: (
        <PageShell number={9}>
          <Bar />
          <PageTitle>Customization options</PageTitle>
          <ul className="mt-4 space-y-3 text-[13px]">
            {[
              ["Panel design", "Classic 32-panel and alternative layouts."],
              ["Colours", "Main and accent colours, or a custom Pantone."],
              ["Logo & brand name", "Placed on the front, sides, back or top."],
              ["Custom text", "Season, club name or campaign line."],
              ["Packaging", "Bulk cartons, boxed, polybagged or retail-ready."],
            ].map(([name, text]) => (
              <li key={name} className="flex gap-3 border-t border-line pt-2.5">
                <span
                  aria-hidden
                  className="mt-[7px] h-1 w-3 shrink-0 -skew-x-[14deg] bg-electric"
                />
                <span>
                  <strong className="block font-extrabold">{name}</strong>
                  <span className="text-slate">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={goStudio}
            className="mt-5 inline-flex min-h-9 items-center gap-1 text-[13px] font-bold text-electric-dark hover:underline"
          >
            Design yours in the studio
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </PageShell>
      ),
    },
    {
      label: "Product specifications",
      node: (
        <PageShell number={10}>
          <Bar />
          <PageTitle>Product specifications</PageTitle>
          <table className="mt-4 w-full border-collapse text-left text-[12px]">
            <thead>
              <tr className="tech text-[10px] uppercase tracking-wider text-slate">
                <th className="pb-1.5 pr-2 font-medium">Collection</th>
                <th className="pb-1.5 pr-2 font-medium">Sizes</th>
                <th className="pb-1.5 font-medium">Build</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-line align-top">
                  <th
                    scope="row"
                    className="py-2 pr-2 text-[12px] font-extrabold"
                  >
                    {p.collectionLabel.replace(" Footballs", "")}
                  </th>
                  <td className="py-2 pr-2 text-slate">
                    {p.sizes.map((s) => s.replace("Size ", "")).join(", ")}
                  </td>
                  <td className="py-2 leading-snug text-slate">
                    {p.construction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[12px] leading-relaxed text-slate">
            Teamwear can be added to a ball order:{" "}
            {teamwearItems.map((t) => t.name.toLowerCase()).join(", ")}.
          </p>
        </PageShell>
      ),
    },
    {
      label: "From brief to dispatch",
      node: (
        <PageShell number={11}>
          <Bar />
          <PageTitle>From brief to dispatch</PageTitle>
          <ol className="mt-4 space-y-3">
            {[
              [
                "Share your brief",
                "Product type, quantities, markets and target price level.",
              ],
              [
                "Approve the design",
                "Panel layout, colours and branding as visual mock-ups.",
              ],
              [
                "Sign off the specification",
                "Size, construction, materials and print areas in writing.",
              ],
              [
                "Approve a sample",
                "A pre-production sample is agreed before bulk production.",
              ],
              [
                "Production and inspection",
                "Cutting, printing, joining and finishing, then checks before packing.",
              ],
              [
                "Packing and dispatch",
                "Packed to the agreed format with shipping prepared with you.",
              ],
            ].map(([name, text], i) => (
              <li key={name} className="flex gap-3 text-[13px]">
                <span className="tech flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-electric text-[12px] text-electric-dark">
                  {i + 1}
                </span>
                <span>
                  <strong className="block font-extrabold">{name}</strong>
                  <span className="text-slate">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </PageShell>
      ),
    },
    { label: "Back cover", cover: true, node: <CoverBack actions={actions} /> },
  ];
}
