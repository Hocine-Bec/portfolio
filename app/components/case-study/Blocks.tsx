// The building blocks of a project page. Each is small and fed from the content files.
import { useEffect, useState, type ReactNode } from "react";
import { BrowserFrame } from "~/components/ui/BrowserFrame";
import { Reveal } from "~/components/ui/Reveal";
import { Rich } from "~/components/ui/Rich";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { useInView } from "~/hooks/useInView";
import { usePrefersReducedMotion } from "~/hooks/useMediaQuery";

type Head = { index: string; label: string; title: string; intro?: string };

/** A numbered section of a project page. */
export function CaseSection({ id, head, children }: { id: string; head: Head; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-[130px] max-sm:pt-24">
      <div className="container-site">
        <Reveal>
          <SectionHeader id={`${id}-title`} {...head} />
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export const Note = ({ children, className = "" }: { children: string; className?: string }) => (
  <p className={`mt-3 text-sm text-muted ${className}`}>
    <Rich text={children} />
  </p>
);

export function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <Reveal className="grid gap-[18px]">
      {paragraphs.map((p) => (
        <p key={p}>
          <Rich text={p} />
        </p>
      ))}
    </Reveal>
  );
}

/** A process's stages in a row; the last one is where it ends (green). They light one after another. */
export function Stages({ label, stages, note }: { label: string; stages: readonly string[]; note: string }) {
  const [ref, inView] = useInView<HTMLOListElement>(0.5);
  const reduced = usePrefersReducedMotion();
  const [litStep, setLit] = useState(-1);
  useEffect(() => {
    if (!inView || reduced) return;
    const timers = stages.map((_, i) => window.setTimeout(() => setLit(i), 200 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduced, stages]);
  const lit = reduced ? stages.length : litStep;
  const cols = stages.length > 4 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "grid-cols-2 lg:grid-cols-4";
  return (
    <Reveal>
      <p className="label-mono mb-3">{label}</p>
      <ol ref={ref} className={`stages grid gap-1.5 ${cols} ${lit < stages.length - 1 ? "is-waiting" : ""}`}>
        {stages.map((s, i) => (
          <li
            key={s}
            className={`rounded-xl border border-line-2 bg-panel px-3 py-3.5 text-[13px] leading-[1.3] font-medium text-fg last:border-accent last:shadow-[0_0_40px_-16px_var(--color-accent)] ${i <= lit ? "is-lit" : ""}`}
          >
            <span className="mb-1.5 block font-mono text-[10.5px] tracking-[0.06em] text-muted">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ol>
      <Note>{note}</Note>
    </Reveal>
  );
}

type Card = { label: string; title?: string; big?: string; text: string };

/** Cards in a row of three: a label, a title or a big number, and a line. */
export function Cards({ items, className = "" }: { items: readonly Card[]; className?: string }) {
  return (
    <div className={`grid gap-3.5 lg:grid-cols-3 ${className}`}>
      {items.map((c, i) => (
        <Reveal key={c.label} delay={(i % 4) * 90} className="rounded-2xl border border-line bg-panel p-[22px]">
          <span className="label-mono text-[11px]">{c.label}</span>
          {c.big && <span className="mt-1 mb-0.5 block font-display text-[30px] leading-none font-semibold tracking-[-0.03em] text-fg">{c.big}</span>}
          {c.title && <h3 className="mt-1.5 mb-2 font-display text-lg leading-[1.3] font-semibold text-fg">{c.title}</h3>}
          <p className="text-[15px]">
            <Rich text={c.text} />
          </p>
        </Reveal>
      ))}
    </div>
  );
}

type GalleryItem = { bar: string; src: string; width: number; height: number; alt: string; caption: string; wide?: boolean };

export function Gallery({ items, label }: { items: readonly GalleryItem[]; label: string }) {
  return (
    <div aria-label={label} className="mt-14 grid gap-5 sm:grid-cols-2">
      {items.map((g, i) => (
        <Reveal as="figure" key={g.src} delay={(i % 4) * 90} className={"wide" in g && g.wide ? "sm:col-span-2" : ""}>
          <BrowserFrame bar={g.bar} src={g.src} width={g.width} height={g.height} alt={g.alt} className="rounded-2xl" />
          <figcaption className="mt-2.5 text-sm text-muted">{g.caption}</figcaption>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps({ steps }: { steps: readonly { title: string; text: string }[] }) {
  return (
    <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal
          as="li"
          key={s.title}
          delay={(i % 4) * 90}
          className="border-line pt-[22px] pr-[22px] pb-5 max-sm:border-t max-sm:first:border-t-0 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-[22px] lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-[22px]"
        >
          <span className="label-mono text-accent">Step {i + 1}</span>
          <b className="mt-2 mb-1.5 block font-display text-[19px] leading-[1.3] font-semibold text-fg">{s.title}</b>
          <p className="text-[15px]">
            <Rich text={s.text} />
          </p>
        </Reveal>
      ))}
    </ol>
  );
}

export function Callout({ label, text }: { label: string; text: string }) {
  return (
    <Reveal as="p" className="mt-7 rounded-xl border border-dashed border-line-2 px-[18px] py-4 text-[14.5px]">
      <span className="label-mono mr-2.5">{label}</span>
      <Rich text={text} />
    </Reveal>
  );
}

/** A simple data table. Cells can carry a tone (bad / good) and the first column reads as the row's name. */
export function Table({ columns, rows, className = "" }: { columns: readonly string[]; rows: readonly (readonly ReactNode[])[]; className?: string }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse text-[15px] max-sm:text-[13.5px]">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} className="border-b border-line px-2.5 py-[11px] text-left font-mono text-[11px] font-medium tracking-[0.08em] text-muted uppercase max-sm:px-1.5">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className="border-b border-line px-2.5 py-[11px] text-fg tabular-nums max-sm:px-1.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Titled items in two columns (what deploying found; the hard parts ahead). */
export function TitledList({ items, tag }: { items: readonly { title: string; text: string }[]; tag?: string }) {
  return (
    <ul className="grid gap-3.5 lg:grid-cols-2">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % 2) * 90} className="rounded-2xl border border-line bg-panel px-[22px] py-5">
          <b className="mb-1.5 block font-display text-[17px] leading-[1.35] font-semibold text-fg">{it.title}</b>
          <p className="text-[15px]">
            <Rich text={it.text} />
          </p>
          {tag && <span className="mt-2.5 block font-mono text-[12.5px] text-accent">{tag}</span>}
        </Reveal>
      ))}
    </ul>
  );
}

/** Label-and-line rows (the limits of the numbers). */
export function Definitions({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <Reveal as="ul" className="border-t border-line">
      {items.map((it) => (
        <li key={it.title} className="grid gap-1 border-b border-line py-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6">
          <b className="font-medium text-fg">{it.title}</b>
          <span>{it.text}</span>
        </li>
      ))}
    </Reveal>
  );
}

export function Terminal({ lines, label }: { lines: readonly { prompt?: boolean; text: string }[]; label: string }) {
  return (
    <pre aria-label={label} className="m-0 rounded-2xl border border-line-2 bg-sunken px-6 py-[22px] font-mono text-[13.5px] leading-[1.9] [overflow-wrap:anywhere] whitespace-pre-wrap text-text max-sm:p-4 max-sm:text-xs">
      {lines.map((l, i) => (
        <span key={i}>
          {l.prompt && <b className="font-normal text-accent">$ </b>}
          {l.text}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}
