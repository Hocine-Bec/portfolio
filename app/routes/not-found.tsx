import { Link } from "react-router";
import { site } from "~/content/site";

export const meta = () => [{ title: `Page not found · ${site.name}` }, { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <div className="container-site py-32 max-sm:py-24">
      <p className="label-mono text-accent">404</p>
      <h1 className="mt-3 font-display text-[clamp(40px,6vw,72px)] leading-none font-bold tracking-[-0.04em] text-fg">This page doesn't exist.</h1>
      <p className="mt-5 max-w-[46ch]">The link may be old, or mistyped. Everything on the site starts from the home page.</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link to="/" className="inline-flex min-h-11 items-center rounded-full bg-accent px-[18px] text-[15px] font-medium text-on-accent hover:bg-accent-hover">
          Back to the home page →
        </Link>
        <Link to="/#projects" className="inline-flex min-h-11 items-center rounded-full border border-outline px-[18px] text-[15px] font-medium text-fg hover:border-accent hover:text-accent">
          See the projects
        </Link>
      </div>
    </div>
  );
}
