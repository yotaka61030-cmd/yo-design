import { useEffect, useState, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Preloader.css";

export interface PreloaderProps extends HTMLAttributes<HTMLDivElement> {
  /** Count-up length in ms. @default 1400 */
  duration?: number;
  /** Text under the counter. */
  label?: ReactNode;
  /** Called once the curtain has lifted. */
  onDone?: () => void;
}

/** Preloader — a full-screen 0→100 counter that lifts away like a curtain. Skipped under reduced motion. */
export function Preloader({ duration = 1400, label, onDone, className, ...props }: PreloaderProps) {
  const [n, setN] = useState(0);
  const [state, setState] = useState<"count" | "lift" | "done">("count");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setState("done"); onDone?.(); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setN(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setState("lift");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration]); // eslint-disable-line react-hooks/exhaustive-deps

  if (state === "done") return null;
  return (
    <div
      {...props}
      role="status"
      aria-label="Loading"
      data-state={state}
      onTransitionEnd={() => { if (state === "lift") { setState("done"); onDone?.(); } }}
      className={cx("yo-preloader", className)}
    >
      <span className="yo-preloader__label">{label}</span>
      <span className="yo-preloader__count">{String(n).padStart(3, "0")}</span>
      <span className="yo-preloader__bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  );
}
