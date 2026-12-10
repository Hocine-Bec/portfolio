import { ButtonLink } from "~/components/ui/Button";
import { Reveal } from "~/components/ui/Reveal";
import type { ProjectSummary } from "~/content/projects";

/** The end of a project page: the other project, and the way back. */
export function EndCard({ label, project }: { label: string; project: ProjectSummary }) {
  return (
    <div className="container-site">
      <Reveal className="mt-[130px] grid items-center gap-8 rounded-[22px] border border-line-2 bg-panel bg-[radial-gradient(ellipse_60%_120%_at_100%_100%,color-mix(in_srgb,var(--color-accent)_10%,transparent),transparent_60%)] p-10 max-sm:px-[22px] max-sm:py-[26px] lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <span className="label-mono">{label}</span>
          <h2 className="mt-1.5 font-display text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-semibold tracking-[-0.03em] text-fg">{project.name}</h2>
          <p className="mt-2">{project.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={project.href} variant="primary">
            {project.slug === "solaris" ? "Read the Solaris case study →" : `Read about ${project.name} →`}
          </ButtonLink>
          <ButtonLink href="/#projects">Back to projects</ButtonLink>
        </div>
      </Reveal>
    </div>
  );
}
