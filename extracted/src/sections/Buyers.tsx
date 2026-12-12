// @ts-nocheck
import { useState } from "react";
import { cn } from "../utils/cn";
import { CheckIcon, MinusIcon, PlusIcon } from "../components/ui/icons";
import { buyerChecklist, faqItems } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";

export function Buyers() {
  const [u, f] = useState(0);
  return (
    <Section id="buyers" tone="ice" labelledBy="buyers-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            id="buyers-title"
            className="mb-8"
            title="Questions about your next football order."
            intro="How selection, branding, sampling, specifications, orders, packaging and shipping typically work in B2B football sourcing."
          />
          <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
            <h3 className="text-base font-extrabold">Helpful to have ready</h3>
            <ul className="mt-4 space-y-3">
              {buyerChecklist.map((d) => (
                <li className="flex gap-3 text-[15px] text-slate" key={d}>
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-electric-dark" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
            {faqItems.map((d, o) => {
              const h = u === o;
              return (
                <li key={d.q}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={h}
                      aria-controls={`faq-${o}`}
                      id={`faq-btn-${o}`}
                      onClick={() => f(h ? null : o)}
                      className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-extrabold sm:px-7 sm:text-lg"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="tech text-sm font-medium text-electric-dark">
                          {String(o + 1).padStart(2, "0")}
                        </span>
                        {d.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                          h
                            ? "border-electric bg-electric text-white"
                            : "border-line",
                        )}
                      >
                        {h ? (
                          <MinusIcon className="h-4 w-4" />
                        ) : (
                          <PlusIcon className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-${o}`}
                    role="region"
                    aria-labelledby={`faq-btn-${o}`}
                    aria-hidden={!h}
                    inert={!h}
                    className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: h ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className={cn(
                        "px-5 pb-6 pl-5 text-[15px] leading-relaxed text-slate transition-all duration-300 sm:pl-[4.25rem] sm:pr-7 sm:text-base",
                        h ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
                      )}>
                        {d.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
