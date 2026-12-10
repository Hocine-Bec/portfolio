import { Reveal } from "~/components/ui/Reveal";
import { Rich } from "~/components/ui/Rich";
import { useInView } from "~/hooks/useInView";
import { Note } from "./Blocks";
import { SystemMap } from "./system-map/SystemMap";
import type { SceneId } from "./system-map/scenes";

type Measure = { label: string; context: string; before: { value: string; share: number }; after: { value: string; share: number } };
type ProblemData = { id: SceneId; title: string; question: string; before: string; after: string; measures: readonly Measure[]; note?: string };

function Bars({ measures }: { measures: readonly Measure[] }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  return (
    <Reveal>
      <div ref={ref} className={`bars grid gap-3.5 ${inView ? "is-in" : ""}`}>
        {measures.map((m) => (
          <div key={m.label} className="grid gap-2">
            <div className="flex justify-between gap-3 text-[14.5px] text-fg max-sm:flex-col max-sm:gap-0.5">
              <span className="shrink-0">{m.label}</span>
              <span className="font-mono text-xs text-muted sm:text-right">
                <Rich text={m.context} />
              </span>
            </div>
            {(["before", "after"] as const).map((k) => (
              <div key={k} className="bar-row grid grid-cols-[64px_minmax(0,1fr)_120px] items-center gap-3 font-mono text-[12.5px] text-muted max-sm:grid-cols-[48px_minmax(0,1fr)_92px]">
                <span>{k === "before" ? "Before" : "After"}</span>
                <div className="h-3 overflow-hidden rounded-md bg-panel-2">
                  <div
                    className={`bar-fill h-full origin-left rounded-md ${k === "after" ? "bg-accent" : "bg-outline"} ${m[k].share > 0 ? "min-w-[3px]" : ""}`}
                    style={{ width: `${m[k].share}%` }}
                  />
                </div>
                <b className={`text-right font-display text-[15px] font-semibold tracking-[-0.01em] ${k === "after" ? "text-accent" : "text-fg"}`}>{m[k].value}</b>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/** One problem: the question on the left (it stays in view on wide screens), the story, the numbers and the map. */
export function Problem({ problem, first }: { problem: ProblemData; first?: boolean }) {
  return (
    <article id={problem.id} className={`grid gap-7 py-11 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12 ${first ? "pt-0" : "border-t border-line"}`}>
      <Reveal className="self-start lg:sticky lg:top-[100px]">
        <span className="font-mono text-[15px] font-semibold text-accent">{problem.id.toUpperCase()}</span>
        <h3 className="mt-2.5 mb-3 font-display text-[28px] leading-[1.15] font-semibold tracking-[-0.02em] text-fg">{problem.title}</h3>
        <p>{problem.question}</p>
      </Reveal>
      <div>
        <Reveal className="mb-[22px] grid gap-3.5 sm:grid-cols-2">
          <div className="rounded-[14px] border border-line bg-panel px-[18px] py-4 text-[15.5px]">
            <span className="label-mono">Before</span>
            <p className="mt-1.5">
              <Rich text={problem.before} />
            </p>
          </div>
          <div className="rounded-[14px] border border-[color-mix(in_srgb,var(--color-accent)_45%,var(--color-line))] bg-panel px-[18px] py-4 text-[15.5px]">
            <span className="label-mono text-accent">After</span>
            <p className="mt-1.5">
              <Rich text={problem.after} />
            </p>
          </div>
        </Reveal>
        <Bars measures={problem.measures} />
        {problem.note && <Note>{problem.note}</Note>}
        <Reveal>
          <SystemMap scene={problem.id} />
        </Reveal>
      </div>
    </article>
  );
}
