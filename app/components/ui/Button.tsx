import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router";

type Variant = "primary" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border font-medium leading-none transition-colors duration-200 [&_svg]:size-[18px] [&_svg]:shrink-0";
const variants: Record<Variant, string> = {
  primary: "border-transparent bg-accent text-on-accent hover:bg-accent-hover",
  outline: "border-outline bg-transparent text-fg hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent",
};
const sizes: Record<Size, string> = {
  sm: "min-h-[38px] px-4 text-sm",
  md: "min-h-11 px-[18px] text-[15px]",
  lg: "min-h-14 px-[26px] text-[17px]",
};

export const buttonClass = (variant: Variant = "outline", size: Size = "md", extra = "") =>
  [base, variants[variant], sizes[size], extra].filter(Boolean).join(" ");

type ButtonLinkProps = { href: string; variant?: Variant; size?: Size; className?: string; children: ReactNode } & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className"
>;

/** A link styled as a button: site pages go through the router, the rest (other sites, mailto, #anchors) are plain links. */
export function ButtonLink({ href, variant, size, className, children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  if (href.startsWith("/"))
    return (
      <Link to={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
