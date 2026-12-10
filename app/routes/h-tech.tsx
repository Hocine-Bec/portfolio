import { Cards, CaseSection, Note, Prose, Stages, Table, Terminal, TitledList } from "~/components/case-study/Blocks";
import { EndCard } from "~/components/case-study/EndCard";
import { Opening } from "~/components/case-study/Opening";
import { Reveal } from "~/components/ui/Reveal";
import { hTechCase as c } from "~/content/h-tech";
import { solaris } from "~/content/projects";
import { pageMeta } from "~/lib/meta";

export const meta = () => pageMeta({ ...c.meta, path: "/projects/h-tech" });

const SourceTag = ({ source }: { source: "brief" | "guess" }) => (
  <span
    className={`inline-block rounded-full border px-[9px] py-[3px] font-mono text-[11px] font-medium tracking-[0.06em] uppercase ${
      source === "brief" ? "border-[color-mix(in_srgb,var(--color-accent)_50%,var(--color-line-2))] text-accent" : "border-line-2 text-muted"
    }`}
  >
    {source}
  </span>
);

export default function HTech() {
  return (
    <>
      <Opening {...c.opening} />

      <CaseSection id="brief" head={c.brief}>
        <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
          <Prose paragraphs={c.brief.paragraphs} />
          <Stages label={c.brief.stagesLabel} stages={c.brief.stages} note={c.brief.stagesNote} />
        </div>
        <Cards className="mt-[18px]" items={c.brief.parts} />
      </CaseSection>

      <CaseSection id="targets" head={c.targets}>
        <Reveal>
          <Table columns={c.targets.columns} rows={c.targets.rows.map((r) => [r.what, <span key="t" className="font-mono text-sm text-text">{r.target}</span>, <SourceTag key="s" source={r.source} />])} />
          <Note>{c.targets.note}</Note>
        </Reveal>
      </CaseSection>

      <CaseSection id="progress" head={c.progress}>
        <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
          <Reveal as="ul" className="relative pl-7 before:absolute before:top-2 before:bottom-2 before:left-1.5 before:w-px before:bg-linear-to-b before:from-accent before:from-80% before:to-line-2">
            {c.progress.items.map((it) => (
              <li
                key={it.title}
                className={`relative grid gap-[3px] pb-[22px] before:absolute before:top-1.5 before:-left-[27px] before:size-[11px] before:rounded-full before:border-[1.5px] ${
                  it.done ? "before:border-accent before:bg-accent" : "before:border-line-2 before:bg-bg"
                }`}
              >
                <b className="font-display text-[17px] leading-[1.3] font-semibold text-fg">{it.title}</b>
                <span className="text-[15px]">{it.text}</span>
              </li>
            ))}
          </Reveal>
          <Reveal>
            <Terminal lines={c.progress.terminal} label="The API so far" />
          </Reveal>
        </div>
      </CaseSection>

      <CaseSection id="ahead" head={c.ahead}>
        <TitledList items={c.ahead.items} />
      </CaseSection>

      <CaseSection id="decisions" head={c.decisions}>
        <Reveal>
          <Table columns={c.decisions.columns} rows={c.decisions.rows} />
          <Note>{c.decisions.note}</Note>
        </Reveal>
      </CaseSection>

      <EndCard label="Other project" project={solaris} />
    </>
  );
}
