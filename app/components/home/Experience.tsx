import { Reveal } from "~/components/ui/Reveal";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { Tags } from "~/components/ui/Tags";
import { experience } from "~/content/home";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="pt-[130px] max-sm:pt-24">
      <div className="container-site">
        <Reveal>
          <SectionHeader id="experience-title" index={experience.index} label={experience.label} title={experience.title} intro={experience.intro} />
        </Reveal>
        {experience.roles.map((role) => (
          <Reveal as="article" key={role.company} className="grid items-start gap-3.5 border-b border-line pt-1.5 pb-[34px] lg:grid-cols-[220px_minmax(0,1fr)_auto] lg:gap-10">
            <div className="grid gap-2">
              <span className="label-mono">{role.dates}</span>
              <h3 className="font-display text-[32px] leading-none font-bold tracking-[-0.03em] text-white">{role.company}</h3>
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-fg">{role.title}</p>
              <p className="mt-1.5 max-w-[52ch]">{role.summary}</p>
              <dl className="mt-4 flex flex-wrap gap-x-[34px] gap-y-3.5">
                {role.figures.map((f) => (
                  <div key={f.value}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <b className="block font-display text-[22px] leading-[1.1] font-semibold tracking-[-0.02em] text-fg">{f.value}</b>
                      <span className="mt-1 block font-mono text-xs text-muted">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <Tags items={role.tags} label="Tools" className="lg:max-w-[280px] lg:justify-end" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
