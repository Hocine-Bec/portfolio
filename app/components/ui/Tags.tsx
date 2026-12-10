/** A row of small pill tags (tools, stacks). */
export function Tags({ items, label, className = "" }: { items: readonly string[]; label?: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line-2 px-3 py-2 font-mono text-[13px] leading-none text-text">
          {t}
        </li>
      ))}
    </ul>
  );
}
