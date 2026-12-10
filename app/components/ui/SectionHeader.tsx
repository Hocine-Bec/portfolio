type Props = { index: string; label: string; title: string; intro?: string; id: string };

/** "01 Experience", the section title, and a short line flush right on wide screens. */
export function SectionHeader({ index, label, title, intro, id }: Props) {
  return (
    <div className="mb-11 grid items-end gap-3 border-b border-line pb-[26px] lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-8">
      <div>
        <p className="mb-3.5 font-mono text-[13px] font-medium tracking-[0.06em] text-accent">
          {index}
          <span className="ml-2 uppercase tracking-[0.1em] text-muted">{label}</span>
        </p>
        <h2 id={id} className="font-display text-[clamp(32px,4.2vw,56px)] leading-[1.05] font-semibold tracking-[-0.035em] text-fg">
          {title}
        </h2>
      </div>
      {intro && <p className="text-[17px] lg:justify-self-end lg:text-right">{intro}</p>}
    </div>
  );
}
