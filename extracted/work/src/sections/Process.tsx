// @ts-nocheck
import { processPhases, processSteps } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";

export function Process() {
  return (
    <Section id="process" tone="navy" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        dark
        title="Nine steps from your first brief to dispatch."
        intro="A clear buyer journey, with the input needed from you at every stage."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {processPhases.map((u, f) => (
          <div
            className="interactive-card rounded-2xl border border-white/12 bg-white/[0.04] p-6 sm:p-7"
            key={u.label}
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="tech text-xs font-medium uppercase tracking-[0.2em] text-electric-soft">
                {"Phase "}
                {f + 1}
                {" · "}
                {u.label}
              </h3>
              <span
                aria-hidden
                className="h-[3px] w-8 -skew-x-[14deg] bg-electric"
              />
            </div>
            <ol className="relative space-y-6">
              <span
                aria-hidden
                className="absolute bottom-3 left-[19px] top-3 w-px bg-white/15"
              />
              {processSteps.slice(u.range[0], u.range[1]).map((d, o) => {
                const h = u.range[0] + o + 1;
                return (
                  <li className="relative flex gap-4" key={d.title}>
                    <span className="tech relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-electric bg-deep text-sm font-medium text-white">
                      {String(h).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="text-lg font-extrabold leading-tight">
                        {d.title}
                      </h4>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">
                        {d.text}
                      </p>
                      <p className="tech mt-2 text-[11.5px] uppercase tracking-wider text-electric-soft">
                        {"Your input · "}
                        {d.input}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
