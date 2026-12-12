// @ts-nocheck
import { cn } from "../utils/cn";
import { ArrowRightIcon } from "../components/ui/icons";
import { Section, SectionHeading } from "../components/ui/Section";
import { ProductCard } from "./ProductCard";
import { collectionFilters, products } from "../data/products";

export function Collection({ filter, setFilter, actions }) {
  const o =
    filter === "all"
      ? products
      : products.filter((h) => h.collection === filter);
  return (
    <Section id="collection" tone="ice" labelledBy="collection-title">
      <SectionHeading
        id="collection-title"
        title="Five football collections. One clear specification path."
        intro="Footballs are our central category. Choose a size and colour on any card, open the specification, then request a quote."
      />
      <div
        role="group"
        aria-label="Filter footballs by collection"
        className="-mx-1 mb-8 flex flex-wrap gap-2"
      >
        {collectionFilters.map((h) => (
          <button
            type="button"
            aria-pressed={filter === h.id}
            onClick={() => setFilter(h.id)}
            className={cn(
              "h-11 rounded-full border px-5 text-sm font-bold transition-colors",
              filter === h.id
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-navy",
            )}
            key={h.id}
          >
            {h.label}
          </button>
        ))}
      </div>
      <p
        className="tech mb-5 text-xs text-slate"
        role="status"
        aria-live="polite"
      >
        {"Showing "}
        {o.length}
        {" of "}
        {products.length}
        {" footballs"}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {o.map((h) => (
          <ProductCard
            product={h}
            onQuote={(v, M, T) =>
              actions.requestQuote({
                category: v.collectionLabel,
                product: `${v.name}`,
                customisation: `Selected from collection: ${M}, ${T}.`,
              })
            }
            onCustomise={() =>
              document.getElementById("studio")?.scrollIntoView()
            }
            key={h.id}
          />
        ))}
        {filter === "all" && (
          <article className="flex flex-col justify-between rounded-[var(--radius-card)] bg-navy p-8 text-white on-dark sm:col-span-2 xl:col-span-1">
            <div>
              <p className="tech text-xs uppercase tracking-[0.18em] text-electric-soft">
                Need something specific?
              </p>
              <h3 className="mt-3 text-2xl font-extrabold leading-tight">
                Build your own football in the Customization Studio.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                Choose colours and panel design, place a logo and name, rotate
                the ball and attach the design to a quote.
              </p>
            </div>
            <a
              href="#studio"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-white hover:text-electric-soft"
            >
              {"Open the studio "}
              <ArrowRightIcon className="h-5 w-5" />
            </a>
          </article>
        )}
      </div>
    </Section>
  );
}
