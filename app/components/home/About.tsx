import { Reveal } from "~/components/ui/Reveal";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { about } from "~/content/home";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-[130px] max-sm:pt-24">
      <div className="container-site">
        <Reveal>
          <SectionHeader id="about-title" index={about.index} label={about.label} title={about.title} intro={about.intro} />
        </Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal>
            <p className="mb-[22px] font-display text-[clamp(22px,2.3vw,30px)] leading-[1.4] font-medium tracking-[-0.02em] text-fg">
              {about.statement.before}
              <em className="text-accent not-italic">{about.statement.accent}</em>
              {about.statement.after}
            </p>
            <p className="mb-4 max-w-[56ch]">{about.line}</p>
            {about.facts.map((f) => (
              <p key={f.label} className="mt-2 flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5 border-t border-line pt-[18px] text-fg">
                <span className="label-mono">{f.label}</span>
                {f.value}
              </p>
            ))}
          </Reveal>
          <Reveal as="ol" className="relative pl-7 before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-px before:bg-linear-to-b before:from-accent before:to-line-2 before:to-30%">
            {about.timeline.map((t) => (
              <li
                key={t.title}
                className={`relative grid gap-[3px] pb-[30px] last:pb-0 before:absolute before:top-[5px] before:-left-[27px] before:size-[11px] before:rounded-full before:border-[1.5px] ${
                  "now" in t && t.now
                    ? "before:border-accent before:bg-accent before:shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-accent)_18%,transparent)]"
                    : "before:border-line-2 before:bg-bg"
                }`}
              >
                <span className="label-mono">{t.dates}</span>
                <b className="font-display text-lg leading-[1.3] font-semibold tracking-[-0.01em] text-fg">{t.title}</b>
                <span className="text-[15.5px]">{t.detail}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
