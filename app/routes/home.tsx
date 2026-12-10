import { About } from "~/components/home/About";
import { Contact } from "~/components/home/Contact";
import { Experience } from "~/components/home/Experience";
import { Hero } from "~/components/home/Hero";
import { Projects } from "~/components/home/Projects";
import { site } from "~/content/site";
import { pageMeta } from "~/lib/meta";

export const meta = () =>
  pageMeta({ title: `${site.name} · ${site.role}`, description: site.description, path: "/", image: "/images/solaris-site.webp" });

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
