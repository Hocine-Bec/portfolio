import { Callout, Cards, CaseSection, Definitions, Gallery, Note, Prose, Stages, Steps, Table, TitledList } from "~/components/case-study/Blocks";
import { EndCard } from "~/components/case-study/EndCard";
import { Opening } from "~/components/case-study/Opening";
import { Problem } from "~/components/case-study/Problem";
import { Reveal } from "~/components/ui/Reveal";
import { Tags } from "~/components/ui/Tags";
import { hTech } from "~/content/projects";
import { solarisCase as c } from "~/content/solaris";
import { pageMeta } from "~/lib/meta";

export const meta = () => pageMeta({ ...c.meta, path: "/projects/solaris" });

export default function Solaris() {
  return (
    <>
      <Opening {...c.opening} />

      <CaseSection id="project" head={c.project}>
        <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
          <Prose paragraphs={c.project.paragraphs} />
          <Stages label={c.project.stagesLabel} stages={c.project.stages} note={c.project.stagesNote} />
        </div>
        <Cards className="mt-[18px]" items={c.project.parts} />
        <Gallery items={c.project.gallery} label={c.project.galleryLabel} />
      </CaseSection>

      <CaseSection id="method" head={c.method}>
        <Steps steps={c.method.steps} />
        <Callout label="Conditions" text={c.method.conditions} />
      </CaseSection>

      <CaseSection id="problems" head={c.problems}>
        {c.problems.items.map((p, i) => (
          <Problem key={p.id} problem={p} first={i === 0} />
        ))}
      </CaseSection>

      <CaseSection id="regression" head={c.regression}>
        <Reveal className="grid items-center gap-7 rounded-[22px] border border-line-2 bg-panel bg-linear-160 from-panel to-[#0b0c10] to-75% p-[34px] max-sm:p-[22px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <span className="label-mono">{c.regression.kicker}</span>
            <h3 className="mt-2 mb-3 font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.02em] text-fg">{c.regression.heading}</h3>
            {c.regression.paragraphs.map((p) => (
              <p key={p} className="mb-3">
                {p}
              </p>
            ))}
          </div>
          <Table
            columns={c.regression.columns}
            rows={c.regression.rows.map((r) => [r.name, r.target, <span key="s" className="text-bad">{r.slow}</span>, <span key="f" className="text-accent">{r.fixed}</span>])}
          />
        </Reveal>
      </CaseSection>

      <CaseSection id="built" head={c.built}>
        <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-[18px] border border-line-2">
              {c.built.layers.map((l, i) => (
                <div
                  key={l.name}
                  className={`grid items-baseline gap-0.5 border-line px-5 py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4 ${i > 0 ? "border-t" : ""} ${
                    ["bg-[#0a0c0f]", "bg-[#0c0e12]", "bg-[#0e1015]", "border-l-[3px] border-l-accent bg-[#101318]"][i]
                  }`}
                >
                  <b className="font-display text-base font-semibold text-fg">{l.name}</b>
                  <p className="text-[15px]">{l.text}</p>
                </div>
              ))}
            </div>
            <Note>{c.built.layersNote}</Note>
          </Reveal>
          <Prose paragraphs={c.built.paragraphs} />
        </div>
        <Cards className="mt-9" items={c.built.cards} />
        <Reveal>
          <Tags items={c.built.stack} label="Stack" className="mt-[22px]" />
        </Reveal>
      </CaseSection>

      <CaseSection id="deploying" head={c.deploying}>
        <TitledList items={c.deploying.items} tag={c.deploying.fix} />
      </CaseSection>

      <CaseSection id="limits" head={c.limits}>
        <Definitions items={c.limits.items} />
      </CaseSection>

      <EndCard label="Next project" project={hTech} />
    </>
  );
}

