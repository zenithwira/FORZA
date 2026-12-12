// @ts-nocheck
import { useState } from "react";
import { cn } from "../utils/cn";
import { footballLayers, joiningMethods } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";
import { images } from "../data/images";

export function ConstructionDiagram({ active, onSelect }) {
  const d = [
      {
        id: "cover",
        r: 150,
        w: 14,
        fill: "#1479E8",
      },
      {
        id: "panels",
        r: 134,
        w: 0,
        fill: "",
      },
      {
        id: "lining",
        r: 113,
        w: 26,
        fill: "#8FB9EE",
      },
      {
        id: "bladder",
        r: 70,
        w: 30,
        fill: "#DCE4EE",
      },
    ],
    o = Array.from(
      {
        length: 12,
      },
      (h, v) => (v * Math.PI * 2) / 12,
    );
  return (
    <svg
      viewBox="0 0 340 340"
      className="mx-auto w-full max-w-[420px]"
      role="img"
      aria-label="Cross-section diagram of a football showing cover, panel seams, lining and bladder layers"
    >
      <circle
        cx="170"
        cy="170"
        r="164"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeDasharray="2 6"
      />
      {d.map((h) =>
        h.id === "panels" ? (
          <g
            opacity={active === "panels" ? 1 : 0.55}
            onClick={() => onSelect("panels")}
            style={{
              cursor: "pointer",
            }}
            key={"panels"}
          >
            {o.map((v, M) => (
              <line
                x1={170 + Math.cos(v) * 150}
                y1={170 + Math.sin(v) * 150}
                x2={170 + Math.cos(v) * 156}
                y2={170 + Math.sin(v) * 156}
                stroke={active === "panels" ? "#fff" : "#0B1930"}
                strokeWidth={active === "panels" ? 4 : 3}
                key={M}
              />
            ))}
            <circle
              cx="170"
              cy="170"
              r="166"
              fill="none"
              stroke={active === "panels" ? "#fff" : "transparent"}
              strokeWidth="1.5"
              strokeDasharray="10 6"
            />
          </g>
        ) : (
          <circle
            cx="170"
            cy="170"
            r={h.r - h.w / 2}
            fill="none"
            stroke={h.fill}
            strokeWidth={h.w}
            opacity={active === h.id ? 1 : 0.35}
            style={{
              transition: "opacity .2s",
              cursor: "pointer",
            }}
            onClick={() => onSelect(h.id)}
            key={h.id}
          />
        ),
      )}
      <circle
        cx="170"
        cy="170"
        r="54"
        fill="#071225"
        stroke={active === "bladder" ? "#fff" : "transparent"}
        strokeWidth="2"
      />
      <text
        x="170"
        y="166"
        textAnchor="middle"
        fill="#6fb0f7"
        fontSize="11"
        fontFamily="var(--font-mono)"
      >
        AIR CHAMBER
      </text>
      <text
        x="170"
        y="184"
        textAnchor="middle"
        fill="rgba(255,255,255,.55)"
        fontSize="10"
        fontFamily="var(--font-mono)"
      >
        pressurised
      </text>
      <rect
        x="164"
        y="288"
        width="12"
        height="40"
        rx="3"
        fill="#fff"
        opacity="0.9"
      />
    </svg>
  );
}

export function Construction() {
  const [u, f] = useState(footballLayers[0].id),
    d = footballLayers.find((o) => o.id === u);
  return (
    <Section id="construction" tone="deep" labelledBy="construction-title">
      <SectionHeading
        id="construction-title"
        dark
        title="What a football is made of, and why it matters when you specify one."
        intro="A buyer-friendly explanation of general football construction. Select a layer to see what it does and what to ask a manufacturer."
      />
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <ConstructionDiagram active={u} onSelect={f} />
          <figure className="mt-8 hidden overflow-hidden rounded-xl lg:block">
            <img
              src={images.construction}
              alt="Macro close-up of football panels with stitched seam and textured synthetic surface"
              className="aspect-[16/9] w-full object-cover"
              loading="lazy"
              width={1200}
              height={900}
            />
          </figure>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <div
            role="tablist"
            aria-label="Football layers"
            className="flex flex-wrap gap-2"
          >
            {footballLayers.map((o) => (
              <button
                role="tab"
                id={`tab-${o.id}`}
                aria-selected={u === o.id}
                aria-controls="layer-panel"
                type="button"
                onClick={() => f(o.id)}
                onKeyDown={(h) => {
                  const v = footballLayers.findIndex((M) => M.id === u);
                  if (h.key === "ArrowRight" || h.key === "ArrowLeft") {
                    const M =
                      (v +
                        (h.key === "ArrowRight" ? 1 : -1) +
                        footballLayers.length) %
                      footballLayers.length;
                    (f(footballLayers[M].id),
                      document
                        .getElementById(`tab-${footballLayers[M].id}`)
                        ?.focus());
                  }
                }}
                tabIndex={u === o.id ? 0 : -1}
                className={cn(
                  "h-11 rounded-full border px-5 text-sm font-bold transition-colors",
                  u === o.id
                    ? "border-electric bg-electric text-white"
                    : "border-white/25 text-white hover:border-white",
                )}
                key={o.id}
              >
                {o.short}
              </button>
            ))}
          </div>
          <div
            id="layer-panel"
            role="tabpanel"
            aria-labelledby={`tab-${u}`}
            className="mt-6 rounded-xl border border-white/15 bg-white/[0.04] p-6 sm:p-8"
          >
            <h3 className="text-2xl font-extrabold">{d.name}</h3>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              {d.text}
            </p>
            <p className="tech mt-5 border-t border-white/15 pt-4 text-[13px] text-electric-soft">
              {"Buyer question → "}
              {d.ask}
            </p>
          </div>
          <div className="mt-8">
            <h3 className="mb-3 text-lg font-extrabold">
              Joining methods compared
            </h3>
            <div
              className="overflow-x-auto rounded-xl border border-white/15"
              tabIndex={0}
              role="region"
              aria-label="Joining methods comparison table (scrollable)"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="tech bg-white/[0.06] text-[11px] uppercase tracking-wider text-white/60">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Method
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      How it works
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Typical fit
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {joiningMethods.map((o) => (
                    <tr
                      className="border-t border-white/10 align-top"
                      key={o.method}
                    >
                      <th scope="row" className="px-4 py-3.5 font-extrabold">
                        {o.method}
                      </th>
                      <td className="px-4 py-3.5 text-white/75">{o.how}</td>
                      <td className="px-4 py-3.5 text-white/75">{o.suits}</td>
                      <td className="px-4 py-3.5 text-white/75">{o.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-white/50 lg:hidden">
              Swipe the table sideways to see all columns.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
