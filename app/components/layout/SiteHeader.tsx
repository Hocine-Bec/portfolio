import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ButtonLink } from "~/components/ui/Button";
import { nav, site } from "~/content/site";
import { useIsWide } from "~/hooks/useMediaQuery";

/** The sticky header. Below 1021px the menu folds into a button and a panel of links. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  const location = useLocation();
  const wide = useIsWide();

  // closes on navigation (state adjusted during render, React's pattern for this) and above the menu's breakpoint
  const [shownFor, setShownFor] = useState(location.key);
  if (shownFor !== location.key) {
    setShownFor(location.key);
    setOpen(false);
  }
  const isOpen = open && !wide;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [isOpen]);

  const toggle = (byKeyboard: boolean) => {
    const next = !isOpen;
    setOpen(next);
    // opened with the keyboard: focus goes to the first link (after the panel renders)
    if (next && byKeyboard) requestAnimationFrame(() => panel.current?.querySelector("a")?.focus());
  };

  return (
    <header ref={header} className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-[14px]">
      <div className="container-site grid h-[68px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="inline-flex items-center gap-2.5 font-display text-[17px] font-semibold tracking-[-0.01em] text-fg transition-colors hover:text-accent">
          <b aria-hidden="true" className="grid size-[26px] place-items-center rounded-[7px] bg-accent font-display text-xs font-bold text-on-accent">
            {site.initials}
          </b>
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} to={item.href} className="rounded-full px-3.5 py-2 text-[15px] text-text transition-colors hover:bg-panel-2 hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <ButtonLink href="/#contact" size="sm" className="max-[480px]:hidden">
            Get in touch
          </ButtonLink>
          <button
            ref={button}
            type="button"
            className="group grid size-[42px] place-items-center rounded-full border border-outline text-fg transition-colors hover:border-accent hover:text-accent lg:hidden"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? "Close the menu" : "Menu"}
            onClick={(e) => toggle(e.detail === 0)}
          >
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className={`block h-[1.5px] w-4 rounded bg-current transition-transform duration-[250ms] ${isOpen ? "translate-y-[3.25px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-4 rounded bg-current transition-transform duration-[250ms] ${isOpen ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <nav ref={panel} id="site-menu" aria-label="Menu" hidden={!isOpen} className="border-t border-line bg-bg/95 px-10 pt-1.5 pb-5 max-sm:px-[18px] lg:hidden">
        {nav.map((item, i) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={() => setOpen(false)}
            className="flex items-baseline gap-3.5 border-b border-line px-0.5 py-[15px] font-display text-xl font-semibold tracking-[-0.01em] text-fg transition-colors hover:text-accent"
          >
            <i className="font-mono text-xs font-medium not-italic text-accent">0{i + 1}</i>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
