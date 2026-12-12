// @ts-nocheck
import { manufacturingStages } from "../data/content";
import { Section, SectionHeading } from "../components/ui/Section";
import { images } from "../data/images";

export function Capabilities() {
  return (
    <Section id="capabilities" labelledBy="capabilities-title">
      <SectionHeading
        id="capabilities-title"
        title="From material to finished ball: six manufacturing stages."
        intro="Six stages every buyer should understand, with the question to ask at each one."
      />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <div
            className="overflow-x-auto rounded-xl border border-line"
            role="region"
            aria-label="Manufacturing stages table (scrollable)"
            tabIndex={0}
          >
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead className="tech bg-ice text-[11px] uppercase tracking-wider text-slate">
                <tr>
                  <th scope="col" className="w-12 px-4 py-3 font-medium">
                    #
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Stage
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    What happens
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Ask the manufacturer
                  </th>
                </tr>
              </thead>
              <tbody>
                {manufacturingStages.map((u, f) => (
                  <tr className="border-t border-line align-top" key={u.stage}>
                    <td className="tech px-4 py-4 text-sm text-electric-dark">
                      {String(f + 1).padStart(2, "0")}
                    </td>
                    <th
                      scope="row"
                      className="px-4 py-4 text-[15px] font-extrabold"
                    >
                      {u.stage}
                    </th>
                    <td className="px-4 py-4 text-[15px] leading-relaxed text-slate">
                      {u.what}
                    </td>
                    <td className="px-4 py-4 text-[15px] font-semibold leading-relaxed">
                      {u.ask}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate lg:hidden">
            Swipe the table sideways to see all columns.
          </p>
        </div>
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <figure>
            <img
              src={images.pitch}
              alt="A football on a floodlit training pitch at night, with blurred goal and lights behind"
              className="aspect-[16/10] w-full lg:aspect-[4/5] rounded-[var(--radius-card)] object-cover"
              loading="lazy"
              width={1600}
              height={900}
            />
          </figure>
        </div>
      </div>
    </Section>
  );
}
