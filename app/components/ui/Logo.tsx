import { site } from "~/content/site";

/** The mark: a terminal prompt with the green block cursor from the hero. The same drawing as public/favicon.svg. */
export function Mark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="8" fill="#0d0f13" />
      <path d="m8.5 11 5.5 5-5.5 5" fill="none" stroke="#f4f5f7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="16.5" y="19" width="8" height="3.2" rx="1" fill="#5ffa74" />
    </svg>
  );
}

/** The mark and the name, lowercase with the green full stop the project titles end with. */
export function Logo() {
  return (
    <>
      <Mark />
      <span className="font-display text-lg font-bold tracking-[-0.045em] lowercase">
        {site.name}
        <span className="text-accent">.</span>
      </span>
    </>
  );
}
