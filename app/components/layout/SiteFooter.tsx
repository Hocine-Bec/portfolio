import { Link } from "react-router";
import { nav, site } from "~/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="container-site flex flex-wrap justify-between gap-4 pt-6 pb-10 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {site.name} · {site.location}
        </span>
        <nav aria-label="Footer" className="flex gap-[18px]">
          {nav.map((item) => (
            <Link key={item.href} to={item.href} className="transition-colors hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
