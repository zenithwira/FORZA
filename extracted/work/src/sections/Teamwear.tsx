// @ts-nocheck
import { Button } from "../components/ui/Button";
import { ShirtIcon } from "../components/ui/icons";
import { Section, SectionHeading } from "../components/ui/Section";
import { images } from "../data/images";
import { teamwearItems } from "../data/products";

export function Teamwear({ actions }) {
  return (
    <Section id="teamwear" labelledBy="teamwear-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            id="teamwear-title"
            className="mb-8"
            title="Teamwear to complete the football programme."
            intro="Footballs lead the range. For clubs and brands that need kit as well, teamwear can be specified alongside the ball order."
          />
          <figure>
            <img
              src={images.teamwear}
              alt="Flat-lay of navy and electric blue football jersey, shorts, training top and tracksuit jacket"
              className="aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover"
              loading="lazy"
              width={1200}
              height={900}
            />
          </figure>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {teamwearItems.map((f) => (
            <li
              className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card)]"
              key={f.id}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ice text-navy">
                <ShirtIcon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold">{f.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate">
                {f.description}
              </p>
              <ul className="tech mt-4 space-y-1 text-[12.5px]">
                {f.options.map((d) => (
                  <li className="flex gap-2" key={d}>
                    <span
                      aria-hidden
                      className="mt-[7px] h-1 w-3 shrink-0 -skew-x-[14deg] bg-electric"
                    />
                    {d}
                  </li>
                ))}
              </ul>
              <Button
                variant="ghost-dark"
                size="sm"
                className="mt-6 w-full"
                onClick={() =>
                  actions.requestQuote({
                    category: "Teamwear",
                    product: `${f.name}`,
                  })
                }
              >
                Request Quote
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
