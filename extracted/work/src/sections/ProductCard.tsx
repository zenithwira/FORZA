// @ts-nocheck
import { useState } from "react";
import { cn } from "../utils/cn";
import { Button } from "../components/ui/Button";
import { ArrowRightIcon, ChevronDownIcon } from "../components/ui/icons";

export function ProductCard({ product, onQuote, onCustomise }) {
  const [o, h] = useState(product.sizes[0]),
    [v, M] = useState(product.colours[0].name),
    [T, x] = useState(false),
    g = `spec-${product.id}`;
  return (
    <article className="interactive-card group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-lift)]">
      <div className="relative bg-ice">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="aspect-square w-full object-cover mix-blend-multiply"
          loading="lazy"
          width={800}
          height={800}
        />
        <span className="tech absolute left-4 top-4 rounded bg-navy px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
          {product.collectionLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold">{product.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate">
          {product.summary}
        </p>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex gap-3">
            <dt className="tech w-24 shrink-0 text-[11px] uppercase tracking-wider text-slate">
              Use
            </dt>
            <dd className="font-semibold">{product.intendedUse}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="tech w-24 shrink-0 text-[11px] uppercase tracking-wider text-slate">
              Build
            </dt>
            <dd className="font-semibold">{product.construction}</dd>
          </div>
        </dl>
        <fieldset className="mt-5">
          <legend className="tech mb-2 text-[11px] uppercase tracking-wider text-slate">
            Size
          </legend>
          <div
            className="flex flex-wrap gap-2"
            role="radiogroup"
            aria-label={`Size for ${product.name}`}
          >
            {product.sizes.map((C) => (
              <button
                type="button"
                role="radio"
                aria-checked={o === C}
                onClick={() => h(C)}
                className={cn(
                  "tech h-9 rounded border px-3 text-xs font-medium transition-colors",
                  o === C
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy hover:border-navy",
                )}
                key={C}
              >
                {C}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4">
          <legend className="tech mb-2 text-[11px] uppercase tracking-wider text-slate">
            {"Colour — "}
            <span className="normal-case text-navy">{v}</span>
          </legend>
          <div
            className="flex flex-wrap gap-2.5"
            role="radiogroup"
            aria-label={`Colour for ${product.name}`}
          >
            {product.colours.map((C) => (
              <button
                type="button"
                role="radio"
                aria-checked={v === C.name}
                aria-label={C.name}
                title={C.name}
                onClick={() => M(C.name)}
                className={cn(
                  "h-9 w-9 rounded-full border-2 p-[3px] transition-colors",
                  v === C.name
                    ? "border-electric"
                    : "border-transparent hover:border-line",
                )}
                key={C.name}
              >
                <span
                  className="block h-full w-full rounded-full border border-black/10"
                  style={{
                    background: C.hex,
                  }}
                />
              </button>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          className="mt-5 flex min-h-11 w-full items-center justify-between border-t border-line pt-3 text-left text-sm font-extrabold uppercase tracking-wider"
          aria-expanded={T}
          aria-controls={g}
          onClick={() => x((C) => !C)}
        >
          {"Specification & customization"}
          <ChevronDownIcon
            className={cn(
              "h-5 w-5 text-electric-dark transition-transform",
              T && "rotate-180",
            )}
          />
        </button>
        <div id={g} hidden={!T} className="pb-1 text-sm">
          <dl className="tech space-y-2 text-[12.5px] leading-snug">
            <div>
              <dt className="text-slate">Material</dt>
              <dd className="font-medium">{product.material}</dd>
            </div>
            <div>
              <dt className="text-slate">Sizes offered</dt>
              <dd className="font-medium">{product.sizes.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-slate">Customization</dt>
              <dd className="font-medium">
                {product.customisation.join(" · ")}
              </dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={onCustomise}
            className="mt-2 inline-flex min-h-9 items-center gap-1 text-sm font-bold text-electric-dark hover:underline"
          >
            {"Design this in the studio "}
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-auto pt-5">
          <Button className="w-full" onClick={() => onQuote(product, o, v)}>
            Request Quote
          </Button>
        </div>
      </div>
    </article>
  );
}
