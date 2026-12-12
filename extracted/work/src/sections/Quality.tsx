// @ts-nocheck
import { QualityIcon } from "../components/ui/icons";
import { qualityChecks } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";

export function Quality() {
  return (
    <Section id="quality" tone="ice" labelledBy="quality-title">
      <SectionHeading
        id="quality-title"
        title="Six checks that make football quality visible to buyers."
        intro="Professional quality control is about agreed criteria checked consistently. These are the concepts a buyer should expect to discuss and document."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {qualityChecks.map((u) => (
          <li
            className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            key={u.title}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white">
                <QualityIcon name={u.icon} className="h-6 w-6" />
              </span>
            </div>
            <h3 className="mt-5 text-lg font-extrabold">{u.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate">
              {u.text}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
