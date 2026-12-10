import { Reveal } from "~/components/ui/Reveal";
import { SectionHeader } from "~/components/ui/SectionHeader";
import { projects } from "~/content/home";
import { allProjects } from "~/content/projects";
import { ProjectPanels } from "./ProjectPanels";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-[130px] max-sm:pt-24">
      <div className="container-site">
        <Reveal>
          <SectionHeader id="projects-title" index={projects.index} label={projects.label} title={projects.title} intro={projects.intro} />
        </Reveal>
        <Reveal>
          <ProjectPanels projects={allProjects} />
        </Reveal>
      </div>
    </section>
  );
}
