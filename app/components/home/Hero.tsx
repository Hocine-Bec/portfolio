import { Link } from "react-router";
import { ButtonLink } from "~/components/ui/Button";
import { GitHubIcon, LinkedInIcon, MailIcon } from "~/components/ui/Icons";
import { hero } from "~/content/home";
import { site } from "~/content/site";
import { HeroStack } from "./HeroStack";

const dock = [
  { service: "github", href: site.github, label: "GitHub", Icon: GitHubIcon },
  { service: "linkedin", href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { service: "email", href: `mailto:${site.email}`, label: "Email", Icon: MailIcon },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-grid relative">
      <div className="container-site relative grid items-center gap-4 pt-12 pb-6 lg:min-h-[min(calc(100vh-68px),860px)] lg:grid-cols-2 lg:py-8 max-sm:pt-10">
        <div>
          <Link
            to={hero.chip.href}
            className="inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-panel py-[7px] pr-3.5 pl-2 text-sm text-text transition-colors hover:border-accent hover:text-accent"
          >
            <i className="rounded-full bg-accent px-2 py-1 font-mono text-[11px] font-medium not-italic tracking-[0.06em] text-on-accent uppercase">{hero.chip.tag}</i>
            {hero.chip.text} →
          </Link>
          <h1 id="hero-title" className="mt-7 mb-[22px] max-w-[15ch] font-display text-[clamp(40px,4.5vw,66px)] leading-[1.03] font-semibold tracking-[-0.035em] text-fg">
            {hero.headline.before}
            <em className="text-accent not-italic">{hero.headline.accent}</em>
            {hero.headline.after}
          </h1>
          <p className="mb-8 max-w-[40ch] text-[19px] leading-[1.55] max-sm:text-lg">
            I'm <b className="font-medium text-fg">{hero.intro.name}</b>
            {hero.intro.rest}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-[18px]">
            <ButtonLink href={hero.cta.href} variant="primary" size="md" className="min-h-12 px-[22px] text-base">
              {hero.cta.label} <span aria-hidden="true">→</span>
            </ButtonLink>
            <nav aria-label="Elsewhere" className="dock">
              {dock.map(({ service, href, label, Icon }) => (
                <a key={service} href={href} data-service={service}>
                  <Icon />
                  <span>{label}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <HeroStack />
      </div>
    </section>
  );
}
