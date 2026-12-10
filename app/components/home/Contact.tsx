import { useEffect, useRef, useState } from "react";
import { ButtonLink, buttonClass } from "~/components/ui/Button";
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "~/components/ui/Icons";
import { Reveal } from "~/components/ui/Reveal";
import { contact } from "~/content/home";
import { site } from "~/content/site";

/** Copies the email address. A tick and "Copied" when it worked, "Press Ctrl+C" if the browser refused. */
function CopyEmail() {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy the email address"
      title="Copy the email address"
      className={buttonClass("outline", "lg", `relative w-14 shrink-0 px-0 max-sm:min-h-[50px] max-sm:w-[50px] ${state === "done" ? "border-accent" : ""}`)}
    >
      {state === "done" ? <CheckIcon className="!size-5 text-accent" /> : <CopyIcon className="!size-5" />}
      <span
        role="status"
        className={`pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-md border border-line-2 bg-panel-2 px-2 py-[3px] text-[11.5px] font-medium whitespace-nowrap text-fg transition-opacity ${
          state === "idle" ? "opacity-0" : "opacity-100"
        }`}
      >
        {state === "done" ? "Copied" : state === "failed" ? "Press Ctrl+C" : ""}
      </span>
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-[130px] max-sm:pt-24">
      <div className="container-site">
        <p className="mb-[18px] font-mono text-[13px] font-medium tracking-[0.06em] text-accent">
          {contact.index}
          <span className="ml-2 tracking-[0.1em] text-muted uppercase">{contact.label}</span>
        </p>
        <Reveal className="rounded-3xl border border-line bg-panel bg-[radial-gradient(ellipse_60%_120%_at_100%_100%,color-mix(in_srgb,var(--color-accent)_11%,transparent),transparent_60%)] px-14 py-16 max-sm:px-[22px] max-sm:py-10">
          <h2 id="contact-title" className="mb-4 max-w-[14ch] font-display text-[clamp(36px,5vw,68px)] leading-[1.05] font-semibold tracking-[-0.035em] text-fg">
            {contact.title}
          </h2>
          <p className="mb-[34px] max-w-[44ch] text-lg">{contact.line}</p>
          <div className="flex gap-2.5 max-sm:gap-2">
            <ButtonLink href={`mailto:${site.email}`} variant="primary" size="lg" className="min-w-0 max-sm:min-h-[50px] max-sm:gap-2 max-sm:px-3.5 max-sm:text-[13px]">
              <MailIcon />
              {site.email}
            </ButtonLink>
            <CopyEmail />
          </div>
          <div className="mt-[26px] flex flex-wrap gap-2.5 border-t border-line pt-[22px]">
            <ButtonLink href={site.github}>
              <GitHubIcon />
              GitHub
            </ButtonLink>
            <ButtonLink href={site.linkedin}>
              <LinkedInIcon />
              LinkedIn
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
