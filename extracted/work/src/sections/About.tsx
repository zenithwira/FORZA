// @ts-nocheck
import { aboutPillars } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";
import { images } from "../data/images";

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            id="about-title"
            title="A football-first approach to manufacturing, presented for international buyers."
            intro="FORZA Athletic Manufacturing works with brands, distributors and professional buyers on football manufacturing and customization. Footballs lead the range; teamwear supports it."
          />
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {aboutPillars.map((u, f) => (
              <div className="interactive-card border-t border-line pt-5" key={u.title}>
                <dt className="flex items-baseline gap-3 text-lg font-extrabold">
                  <span className="tech text-sm font-medium text-electric-dark">
                    0{f + 1}
                  </span>
                  {u.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-slate">
                  {u.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-5">
          <figure className="relative">
            <img
              src={images.workshop}
              alt="Hands stitching football panels with threads and tools on a workbench"
              className="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-card)] lg:aspect-[4/5]"
              loading="lazy"
              width={1200}
              height={900}
            />
          </figure>
        </div>
      </div>
    </Section>
  );
}
