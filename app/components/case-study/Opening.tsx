import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { BrowserFrame } from "~/components/ui/BrowserFrame";
import { ButtonLink } from "~/components/ui/Button";
import { useInView } from "~/hooks/useInView";
import { fmt } from "./system-map/engine";

type Fact = { label: string; value: string };
type LinkItem = { label: string; href: string; primary?: boolean };
type Shot = { bar: string; src: string; width: number; height: number; alt: string; caption?: string };
export type GlanceItem = { label: string; was: string } & ({ value: string } | { from: number; to: number; decimals: number; unit: string });

/** A headline number. With from/to it counts down from the "before" to the measured value when it comes into view. */
function GlanceValue({ item, run }: { item: GlanceItem; run: boolean }) {
  const final = "value" in item ? item.value : fmt(item.to, item.decimals) + item.unit;
  const [text, setText] = useState(final);
  const started = useRef(false);
  useEffect(() => {
    if ("value" in item || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!run) {
      if (!started.current) setText(fmt(item.from, 0) + item.unit);
      return;
    }
    started.current = true;
    let frame = 0;
    const t0 = performance.now() + 250;
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - t0) / 1600));
      const e = 1 - Math.pow(1 - k, 4);
      const v = item.from + (item.to - item.from) * e;
      setText((k < 1 ? fmt(item.decimals ? v : Math.round(v), item.decimals) : fmt(item.to, item.decimals)) + item.unit);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [item, run]);
  return <b className="block font-display text-[30px] leading-[1.05] font-semibold tracking-[-0.03em] text-fg tabular-nums max-sm:text-2xl">{text}</b>;
}

export function Glance({ items, label }: { items: readonly GlanceItem[]; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.5);
  return (
    <div ref={ref} aria-label={label} className="mt-7 grid grid-cols-2 overflow-hidden rounded-[18px] border border-line bg-panel lg:grid-cols-4">
      {items.map((item, i) => (
        <div key={item.label} className={`border-line px-6 py-[22px] max-sm:p-4 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "max-lg:border-b" : ""} lg:border-r lg:last:border-r-0`}>
          <GlanceValue item={item} run={inView} />
          <span className="mt-2 block text-[14.5px] leading-[1.4]">{item.label}</span>
          <span className="mt-1 block font-mono text-xs text-muted">{item.was}</span>
        </div>
      ))}
    </div>
  );
}

type OpeningProps = { kicker: string; title: string; lede: string; facts: readonly Fact[]; links: readonly LinkItem[]; shot: Shot; glance: readonly GlanceItem[]; glanceLabel: string };

/** A project page's first screen: what it is, the facts, the links, the picture and the headline numbers. */
export function Opening({ kicker, title, lede, facts, links, shot, glance, glanceLabel }: OpeningProps) {
  return (
    <div className="container-site">
      <Link to="/#projects" className="mt-10 inline-flex gap-2 py-2.5 font-mono text-[13px] font-medium tracking-[0.06em] text-muted uppercase transition-colors hover:text-accent">
        ← All projects
      </Link>
      <div className="mt-5 grid items-end gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <span className="label-mono text-accent">{kicker}</span>
          <h1 className="mt-3 mb-[18px] font-display text-[clamp(56px,8vw,112px)] leading-[0.95] font-bold tracking-[-0.05em] text-white">
            {title}
            <span className="text-accent">.</span>
          </h1>
          <p className="max-w-[36ch] text-[21px] leading-[1.55] max-sm:text-lg">{lede}</p>
        </div>
        <div>
          <dl className="border-t border-line">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-line py-[13px] max-sm:grid-cols-1 max-sm:gap-0.5">
                <dt className="font-mono text-[11px] leading-loose font-medium tracking-[0.08em] text-muted uppercase">{f.label}</dt>
                <dd className="text-[15px] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-[22px] flex flex-wrap gap-2">
            {links.map((l) => (
              <ButtonLink key={l.href} href={l.href} variant={l.primary ? "primary" : "outline"}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
      <figure className="mt-14">
        <BrowserFrame {...shot} eager />
        {shot.caption && <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>}
      </figure>
      <Glance items={glance} label={glanceLabel} />
    </div>
  );
}
