// The system map's engine: draws the system (SVG) for a scene and gives the scene the moves it plays with.
// Ported from the Solaris case study page; the scenes (scenes.ts) script each problem's request.

export const GREEN = "#5ffa74";
export const WHITE = "#f4f5f7";
export const RED = "#ff8a7a";
const NS = "http://www.w3.org/2000/svg";

export const fmt = (v: number, dec: number) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export type Version = "before" | "after";

export type SceneConfig = {
  aria: string;
  left: [string, string];
  db: string;
  mail: string | null;
  metric: string;
  kind: "clock" | "metric";
  before: (a: Actions, id: number) => Promise<void>;
  after: (a: Actions, id: number) => Promise<void>;
  end: Record<Version, (a: Actions) => void>;
};

type TravelOptions = { reverse?: boolean; r?: number; stop?: number; square?: boolean };

export type Actions = {
  ok: (id: number) => boolean;
  mark: (nodes?: string | string[], cls?: string) => void;
  add: (node: string, cls: string) => void;
  rm: (node: string, cls: string) => void;
  say: (text: string, detail?: string) => void;
  travel: (wire: string, colour: string, ms: number, opts?: TravelOptions) => Promise<void>;
  rows: (list: string[]) => void;
  pop: (text: string, colour?: string) => void;
  sending: (ms: number) => Promise<void>;
  later: (on: boolean) => void;
  clock: (ms: number, to: number, dec: number) => void;
  result: (html: string, tone?: "good" | "bad") => void;
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const box = (n: string, x: number, y: number, t: string, sub: string, extra = "") =>
  `<g class="m-node" data-n="${n}"><rect x="${x}" y="${y}" width="160" height="70" rx="12"/><text class="t" x="${x + 80}" y="${y + 31}" text-anchor="middle">${esc(t)}</text><text class="s" x="${x + 80}" y="${y + 51}" text-anchor="middle">${esc(sub)}</text>${extra}</g>`;
const killed = (x: number, y: number) => `<text class="x" x="${x + 80}" y="${y + 51}" text-anchor="middle">✕ killed (kill -9)</text>`;

/** The drawing for one layout: wide screens left to right; phones top to bottom so the labels stay readable. */
function geometry(cfg: SceneConfig, vertical: boolean) {
  const mail = !!cfg.mail;
  if (!vertical) {
    const y = mail ? 135 : 40;
    const dy = mail ? 240 : 40;
    return {
      vb: `0 0 760 ${mail ? 350 : 175}`,
      slots: [560, mail ? 322 : 122],
      pop: [640, mail ? 342 : 160],
      prog: [560, 112],
      svg: `<path class="wire" data-w="LA" d="M180 ${y + 35} H300"/>
        <path class="wire" data-w="AD" d="${mail ? "M460 190 C 520 190, 520 270, 560 270" : "M460 75 H560"}"/>
        ${mail ? '<path class="wire" data-w="AM" d="M460 150 C 520 150, 520 70, 560 70"/><path class="wire dash" data-w="DM" d="M640 240 V 105"/><text class="wire-label" x="652" y="176">dispatcher</text><text class="later" x="560" y="22">LATER, OUTSIDE THE REQUEST</text>' : ""}
        ${box("left", 20, y, cfg.left[0], cfg.left[1])}${box("api", 300, y, "API", "ASP.NET Core", killed(300, y))}${box("db", 560, dy, "PostgreSQL", cfg.db)}
        ${mail ? box("mail", 560, 35, "Mail server", cfg.mail ?? "") : ""}`,
    };
  }
  return {
    vb: `0 0 360 ${mail ? 372 : 368}`,
    slots: [mail ? 190 : 100, 322],
    pop: [mail ? 270 : 180, 352],
    prog: [10, 318],
    svg: `<path class="wire" data-w="LA" d="M180 70 V130"/>
      <path class="wire" data-w="AD" d="${mail ? "M210 200 C 210 225, 270 225, 270 250" : "M180 200 V250"}"/>
      ${mail ? '<path class="wire" data-w="AM" d="M150 200 C 150 225, 90 225, 90 250"/><path class="wire dash" data-w="DM" d="M190 285 H170"/><text class="wire-label" x="180" y="244" text-anchor="middle">dispatcher</text>' : ""}
      ${box("left", 100, 0, cfg.left[0], cfg.left[1])}${box("api", 100, 130, "API", "ASP.NET Core", killed(100, 130))}
      ${mail ? box("mail", 10, 250, "Mail server", cfg.mail ?? "") + box("db", 190, 250, "PostgreSQL", cfg.db) : box("db", 100, 250, "PostgreSQL", cfg.db)}`,
  };
}

type Parts = { svgHost: HTMLElement; metric: HTMLElement; caption: HTMLElement };

/**
 * One map: draws the scene into svgHost and plays it. Returns controls; the React component owns the buttons.
 * Every animation checks it is still the current run (a newer play, a layout change or unmount cancels it).
 */
export function createMap(parts: Parts, cfg: SceneConfig, opts: { vertical: () => boolean; reducedMotion: () => boolean }) {
  const { svgHost, metric, caption } = parts;
  let run = 0;
  let clockOn = false;
  let svg!: SVGSVGElement;
  let dots!: SVGGElement;
  let slots!: SVGGElement;

  const draw = () => {
    const g = geometry(cfg, opts.vertical());
    svgHost.innerHTML = `<svg viewBox="${g.vb}" role="img" aria-label="${esc(cfg.aria)}">${g.svg}
      ${cfg.mail ? `<rect x="${g.prog[0]}" y="${g.prog[1]}" width="160" height="4" rx="2" fill="#1a1d22" data-pbg opacity="0"/><rect class="progress" x="${g.prog[0]}" y="${g.prog[1]}" width="0" height="4" rx="2" data-p opacity="0"/>` : ""}
      <g class="slots" transform="translate(${g.slots[0]} ${g.slots[1]})"></g><text class="pop" data-pop x="${g.pop[0]}" y="${g.pop[1]}" text-anchor="middle"></text><g data-dots></g></svg>`;
    svg = svgHost.querySelector("svg")!;
    dots = svg.querySelector("[data-dots]")!;
    slots = svg.querySelector(".slots")!;
  };
  const node = (n: string) => svg.querySelector(`.m-node[data-n="${n}"]`);

  const a: Actions = {
    ok: (id) => id === run,
    mark(ns, cls = "hot") {
      svg.querySelectorAll(".m-node").forEach((x) => x.classList.remove("hot", "slow"));
      ([] as string[]).concat(ns ?? []).forEach((k) => node(k)?.classList.add(cls));
    },
    add: (n, cls) => node(n)?.classList.add(cls),
    rm: (n, cls) => node(n)?.classList.remove(cls),
    say(t, i) {
      caption.innerHTML = esc(t) + (i ? `<i>${esc(i)}</i>` : "");
    },
    // a dot along a wire; reverse runs it from the second node to the first; stop < 1 fades it out part-way
    travel(w, colour, ms, { reverse = false, r = 7, stop = 1, square = false } = {}) {
      return new Promise((res) => {
        const p = svg.querySelector<SVGPathElement>(`[data-w="${w}"]`);
        if (!p) return res();
        const L = p.getTotalLength();
        const c = document.createElementNS(NS, square ? "rect" : "circle");
        if (square) {
          c.setAttribute("width", String(r * 2));
          c.setAttribute("height", String(r * 2));
          c.setAttribute("rx", "3");
        } else c.setAttribute("r", String(r));
        c.setAttribute("fill", colour);
        (c as SVGElement).style.filter = `drop-shadow(0 0 6px ${colour})`;
        dots.append(c);
        const t0 = performance.now();
        const f = (now: number) => {
          const k = Math.min(1, (now - t0) / ms);
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          const d = e * stop;
          const pt = p.getPointAtLength((reverse ? 1 - d : d) * L);
          if (square) {
            c.setAttribute("x", String(pt.x - r));
            c.setAttribute("y", String(pt.y - r));
          } else {
            c.setAttribute("cx", String(pt.x));
            c.setAttribute("cy", String(pt.y));
          }
          if (k < 1) requestAnimationFrame(f);
          else {
            if (stop < 1) {
              (c as SVGElement).style.transition = "opacity .5s";
              (c as SVGElement).style.opacity = "0";
              setTimeout(() => c.remove(), 500);
            } else c.remove();
            res();
          }
        };
        requestAnimationFrame(f);
      });
    },
    // rows in PostgreSQL, drawn under it: g a row, r a duplicate, w an email waiting to be sent
    rows(list) {
      slots.innerHTML = list
        .map((c, i) => `<rect x="${(i % 8) * 20}" y="${Math.floor(i / 8) * 9}" width="16" height="6" rx="3" fill="${c === "r" ? RED : c === "w" ? WHITE : GREEN}"/>`)
        .join("");
    },
    pop(t, colour) {
      const e = svg.querySelector("[data-pop]");
      if (!e) return;
      e.textContent = t;
      e.setAttribute("fill", colour ?? "#8b9099");
    },
    async sending(ms) {
      const p = svg.querySelector("[data-p]");
      const bg = svg.querySelector("[data-pbg]");
      if (!p || !bg) return;
      p.setAttribute("opacity", "1");
      bg.setAttribute("opacity", "1");
      const t0 = performance.now();
      await new Promise<void>((res) => {
        const f = (now: number) => {
          const k = Math.min(1, (now - t0) / ms);
          p.setAttribute("width", String(160 * k));
          if (k < 1) requestAnimationFrame(f);
          else res();
        };
        requestAnimationFrame(f);
      });
      p.setAttribute("opacity", "0");
      bg.setAttribute("opacity", "0");
      p.setAttribute("width", "0");
    },
    later(on) {
      svg.querySelectorAll(".later, .wire-label").forEach((x) => x.classList.toggle("on", on));
    },
    // the clock follows the animation (ms) and stops on the measured figure (to), never past it
    clock(ms, to, dec) {
      metric.className = "metric";
      clockOn = true;
      const t0 = performance.now();
      const f = (now: number) => {
        if (!clockOn) return;
        const val = Math.min(to, (to * (now - t0)) / ms);
        metric.textContent = `${fmt(dec ? val : Math.round(val), dec)} ms`;
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    },
    result(html, tone) {
      clockOn = false;
      metric.innerHTML = html;
      metric.className = `metric ${tone ? `is-${tone}` : ""}`;
    },
  };

  const reset = () => {
    clockOn = false;
    draw();
    metric.className = "metric";
    metric.textContent = cfg.kind === "clock" ? "0 ms" : "–";
    caption.innerHTML = "";
  };

  return {
    /** Shows a version's end state without playing it (first paint, reduced motion, a layout change). */
    showEnd(v: Version) {
      run++;
      reset();
      cfg.end[v](a);
    },
    play(v: Version) {
      const id = ++run;
      reset();
      if (opts.reducedMotion()) return cfg.end[v](a);
      void cfg[v](a, id);
    },
    stop() {
      run++;
      clockOn = false;
    },
  };
}
