import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "~/hooks/useInView";

type Props = { as?: ElementType; className?: string; delay?: number; children: ReactNode; style?: CSSProperties };

/** Rises into view once. Without JS or with reduced motion, it is simply shown (see motion.css). */
export function Reveal({ as: Tag = "div", className = "", delay = 0, children, style }: Props) {
  const [ref, inView] = useInView<HTMLElement>(0.12);
  return (
    <Tag ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}>
      {children}
    </Tag>
  );
}
