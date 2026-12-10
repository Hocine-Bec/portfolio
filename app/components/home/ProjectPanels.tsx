import { useCallback, useEffect, useRef, useState } from "react";
import { ButtonLink } from "~/components/ui/Button";
import { type ProjectSummary } from "~/content/projects";
import { useIsWide } from "~/hooks/useMediaQuery";

function Terminal({ lines }: { lines: { prompt?: boolean; text: string }[] }) {
  return (
    <pre>
      {lines.map((l, i) => (
        <span key={i}>
          {l.prompt && <b className="font-normal text-accent">$ </b>}
          {l.text}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}

function Visual({ project, thumb = false }: { project: ProjectSummary; thumb?: boolean }) {
  const v = project.visual;
  if (v.kind === "image")
    return <img src={v.src} width={v.width} height={v.height} alt={thumb ? "" : v.alt} loading="lazy" decoding="async" />;
  return <Terminal lines={v.lines} />;
}

function OpenContent({ project }: { project: ProjectSummary }) {
  return (
    <>
      <span className="label-mono text-accent">
        {project.number} · {project.status}
      </span>
      <h3 className="my-0.5 font-display text-[50px] leading-none font-bold tracking-[-0.04em] text-white max-sm:text-4xl">
        {project.name}
        <span className="text-accent">.</span>
      </h3>
      <p>{project.summary}</p>
      {project.figures && (
        <ul className="my-1.5">
          {project.figures.map((f) => (
            <li key={f.label} className="grid grid-cols-[130px_minmax(0,1fr)] items-baseline gap-3.5 border-t border-line py-[11px] last:border-b max-sm:grid-cols-[104px_minmax(0,1fr)]">
              <b className="font-display text-[27px] leading-none font-semibold tracking-[-0.03em] text-fg max-sm:text-[22px]">{f.value}</b>
              <span className="text-[15px]">
                {f.label}
                <span className="mt-[3px] block font-mono text-xs text-muted">{f.context}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {project.meta && (
        <dl className="mt-0.5 grid gap-2.5">
          {project.meta.map((m) => (
            <div key={m.label}>
              <dt className="label-mono text-[11px]">{m.label}</dt>
              <dd className="mt-0.5 text-[15px] text-fg">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        <ButtonLink href={project.href} variant="primary" size="sm" className="px-[13px] text-[13.5px]">
          {project.cta} →
        </ButtonLink>
        {project.live && (
          <ButtonLink href={project.live} size="sm" className="px-[13px] text-[13.5px]">
            Live site ↗
          </ButtonLink>
        )}
        <ButtonLink href={project.code} size="sm" className="px-[13px] text-[13.5px]">
          Code
        </ButtonLink>
      </div>
    </>
  );
}

/**
 * The projects as expanding panels. Wide screens: one open (hover or click opens another); what can't be seen can't
 * take focus; opening one with the keyboard moves focus to its first link. Below 1021px: stacked, all open.
 */
export function ProjectPanels({ projects }: { projects: ProjectSummary[] }) {
  const [openSlug, setOpenSlug] = useState(projects[0]?.slug);
  const wide = useIsWide();
  const refs = useRef(new Map<string, HTMLDivElement>());
  const focusAfterOpen = useRef<string | null>(null);

  useEffect(() => {
    const slug = focusAfterOpen.current;
    if (!slug) return;
    focusAfterOpen.current = null;
    refs.current.get(slug)?.querySelector<HTMLElement>(".panel-body a")?.focus();
  }, [openSlug]);

  const open = useCallback((slug: string, byKeyboard = false) => {
    if (byKeyboard) focusAfterOpen.current = slug;
    setOpenSlug(slug);
  }, []);

  return (
    <div className="panels">
      {projects.map((p) => {
        const isOpen = p.slug === openSlug;
        return (
          <div
            key={p.slug}
            ref={(el) => {
              if (el) refs.current.set(p.slug, el);
            }}
            className={`panel ${isOpen ? "is-open" : ""}`}
            onPointerEnter={() => wide && open(p.slug)}
          >
            <button
              type="button"
              className="panel-toggle"
              aria-expanded={isOpen}
              aria-label={`Open ${p.name}`}
              inert={wide && isOpen}
              onClick={(e) => open(p.slug, e.detail === 0)}
            >
              <span className="num">{p.number}</span>
              <span className="vertical">{p.name}</span>
              <span className="thumb" aria-hidden="true">
                <Visual project={p} thumb />
              </span>
              <span className="status">
                {p.shortStatus}
                <i className="plus" aria-hidden="true">
                  +
                </i>
              </span>
            </button>
            <div className="panel-body" inert={wide && !isOpen}>
              <div className="visual">
                <Visual project={p} />
              </div>
              <div className="text">
                <OpenContent project={p} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
