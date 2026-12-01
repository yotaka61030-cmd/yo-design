import { useEffect, useRef } from "react";
import "./CursorTrail.css";

export interface CursorTrailProps {
  /** Element the trail is limited to. Defaults to the whole window. */
  target?: React.RefObject<HTMLElement | null>;
  /** Trail length in points. @default 28 */
  length?: number;
}

/**
 * CursorTrail — a glowing colour trail that follows the pointer and grows thicker while dragging.
 * Colours come from --trail-from → --trail-to. Hidden on touch-only devices and under reduced motion.
 */
export function CursorTrail({ target, length = 28 }: CursorTrailProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const c = ref.current!, ctx = c.getContext("2d")!;
    const css = getComputedStyle(c);
    const from = css.getPropertyValue("--trail-from").trim() || "orange";
    const to = css.getPropertyValue("--trail-to").trim() || "teal";
    const pts: { x: number; y: number }[] = [];
    let down = false, raf = 0, idle = 0, active = false;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    const inside = (e: PointerEvent) => {
      const t = target?.current;
      if (!t) return true;
      const r = t.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    const move = (e: PointerEvent) => {
      if (!inside(e)) return;
      pts.push({ x: e.clientX, y: e.clientY });
      if (pts.length > length) pts.shift();
      idle = 0;
      if (!active) { active = true; raf = requestAnimationFrame(draw); }
    };
    const onDown = () => { down = true; };
    const onUp = () => { down = false; };

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      idle++;
      if (idle > 2 && pts.length) pts.shift(); // tail catches up when the pointer rests
      if (pts.length > 1) {
        const g = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[pts.length - 1].x, pts[pts.length - 1].y);
        g.addColorStop(0, to);
        g.addColorStop(1, from);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.shadowColor = from;
        ctx.shadowBlur = down ? 28 : 16;
        for (let i = 1; i < pts.length; i++) {
          const k = i / pts.length;
          ctx.globalAlpha = k;
          ctx.strokeStyle = g;
          ctx.lineWidth = (down ? 18 : 7) * k;
          ctx.beginPath();
          ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
          ctx.lineTo(pts[i].x, pts[i].y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      if (pts.length) raf = requestAnimationFrame(draw);
      else active = false;
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", size);
    };
  }, [target, length]);

  return <canvas ref={ref} className="yo-cursor-trail" aria-hidden="true" />;
}
