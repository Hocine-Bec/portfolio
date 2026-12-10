import { useEffect, useRef, useState } from "react";
import { createMap, type Version } from "./engine";
import { SCENES, type SceneId } from "./scenes";

/**
 * One Solaris problem played through the system. React owns the controls; the engine draws and animates the SVG.
 * Shows the "before" result first, plays when scrolled into view, and redraws (without playing) when the layout
 * switches between wide (left to right) and phone (top to bottom).
 */
export function SystemMap({ scene }: { scene: SceneId }) {
  const cfg = SCENES[scene];
  const svgHost = useRef<HTMLDivElement>(null);
  const metric = useRef<HTMLParagraphElement>(null);
  const caption = useRef<HTMLParagraphElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const map = useRef<ReturnType<typeof createMap> | null>(null);
  const [version, setVersion] = useState<Version>("before");
  const versionRef = useRef<Version>("before");

  useEffect(() => {
    if (!svgHost.current || !metric.current || !caption.current || !root.current) return;
    const narrow = window.matchMedia("(max-width: 640px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const m = createMap({ svgHost: svgHost.current, metric: metric.current, caption: caption.current }, cfg, {
      vertical: () => narrow.matches,
      reducedMotion: () => reduced.matches,
    });
    map.current = m;
    m.showEnd("before");
    const onLayout = () => m.showEnd(versionRef.current);
    narrow.addEventListener("change", onLayout);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          m.play(versionRef.current);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(root.current);
    return () => {
      m.stop();
      io.disconnect();
      narrow.removeEventListener("change", onLayout);
    };
  }, [cfg]);

  const choose = (v: Version) => {
    setVersion(v);
    versionRef.current = v;
    map.current?.play(v);
  };
  const name = scene.toUpperCase();

  return (
    <div ref={root} className="system-map">
      <div className="map-top">
        <div className="segment" role="group" aria-label={`${name}: before or after the fix`}>
          {(["before", "after"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={version === v} onClick={() => choose(v)}>
              {v === "before" ? "Before" : "After"}
            </button>
          ))}
        </div>
        <button type="button" className="replay" aria-label={`Replay ${name}`} onClick={() => map.current?.play(version)}>
          ↻ Replay
        </button>
      </div>
      <div className="map-body">
        <div ref={svgHost} />
        <div className="map-side">
          <div>
            <p className="metric-label">{cfg.metric}</p>
            <p ref={metric} className="metric" />
          </div>
          <p ref={caption} className="caption" aria-live="polite" />
        </div>
      </div>
    </div>
  );
}
