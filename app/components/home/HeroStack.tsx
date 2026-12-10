import { useEffect, useRef, useState } from "react";
import { hero } from "~/content/home";
import { usePrefersReducedMotion } from "~/hooks/useMediaQuery";

const { stack } = hero;

/** Splits text into plain parts and keyword parts (highlighted in green). */
function highlight(text: string, keywords: readonly string[]) {
  const pattern = new RegExp(`\\b(${[...keywords].sort((a, b) => b.length - a.length).map((k) => k.replace(/ /g, "\\s+")).join("|")})\\b`, "g");
  return text.split(pattern).map((part, i) => (i % 2 === 1 ? <span key={i} className="kw">{part}</span> : part));
}

/**
 * The hero's picture: Solaris's table, endpoint and website stacked in 3D.
 * Pre-rendered as the finished stack (with the full code), so it shows without JavaScript. With JavaScript, the windows
 * assemble, then the endpoint types itself in; the stack leans toward the cursor and spreads on hover, focus and scroll.
 */
export function HeroStack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [assembled, setAssembled] = useState(false);
  const [typed, setTyped] = useState(stack.api.code.length);
  const [open, setOpen] = useState(false);

  // the intro: assemble, then type
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const wins = [...el.querySelectorAll<HTMLElement>(".win")];
    const timers: number[] = [];
    const frame = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setTyped(0);
        wins.forEach((w, i) => (w.style.transitionDelay = `${i * 0.4}s`));
        setAssembled(true);
        timers.push(
          window.setTimeout(() => {
            wins.forEach((w) => (w.style.transitionDelay = ""));
            const code = stack.api.code;
            const step = (n: number) => {
              setTyped(n);
              if (n < code.length) timers.push(window.setTimeout(() => step(n + (code[n] === " " ? 2 : 1)), 20));
            };
            step(0);
          }, 2200),
        );
      }),
    );
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, []);

  // the stack leans toward the cursor (wide screens) and spreads as the page scrolls past it
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = el.closest("section");
    const wide = window.matchMedia("(min-width: 1021px)");
    const onMove = (e: PointerEvent) => {
      if (!wide.matches) return;
      const r = el.getBoundingClientRect();
      const u = (e.clientX - r.left) / r.width - 0.5;
      const v = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--pz", `${(u * 6).toFixed(2)}deg`);
      el.style.setProperty("--px", `${(-v * 5).toFixed(2)}deg`);
    };
    const onLeave = () => {
      el.style.setProperty("--pz", "0deg");
      el.style.setProperty("--px", "0deg");
    };
    const onScroll = () => {
      if (!section) return;
      const r = section.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, -r.top / (r.height * 0.55)));
      el.style.setProperty("--scr", (k * 0.9).toFixed(3));
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const code = stack.api.code;
  return (
    <div
      ref={ref}
      className={`hero-stack ${!assembled && !reduced ? "is-pre" : ""} ${open ? "is-open" : ""}`}
      tabIndex={0}
      role="img"
      aria-label={stack.aria}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <div className="deck" aria-hidden="true">
        <div className="win win-data">
          <div className="win-bar">
            <i /> <i /> <i /> <span>{stack.data.file}</span>
          </div>
          <pre>{highlight(stack.data.sql, stack.data.keywords)}</pre>
        </div>
        <div className="win win-api">
          <div className="win-bar">
            <i /> <i /> <i /> <span>{stack.api.file}</span>
          </div>
          <pre>
            {highlight(code.slice(0, typed), stack.api.keywords)}
            <span className="caret" />
          </pre>
        </div>
        <div className="win win-ui">
          <div className="win-bar">
            <i /> <i /> <i /> <span>{stack.ui.file}</span>
          </div>
          <img src={stack.ui.image.src} width={stack.ui.image.width} height={stack.ui.image.height} alt="" fetchPriority="high" />
        </div>
      </div>
      <span className="stack-label label-data" aria-hidden="true">
        <i />
        {stack.data.label}
      </span>
      <span className="stack-label label-api" aria-hidden="true">
        <i />
        {stack.api.label}
      </span>
      <span className="stack-label label-ui" aria-hidden="true">
        <i />
        {stack.ui.label}
      </span>
    </div>
  );
}
