import { useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cx } from "../utils/cx";
import "./TiltCard.css";

export interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt in degrees. @default 8 */
  max?: number;
}

/** TiltCard — tilts in 3D toward the pointer with a moving glare. Wrap a Card or any content. */
export function TiltCard({ max = 8, className, children, onPointerMove, onPointerLeave, ...props }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (e.pointerType !== "mouse") return;
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const s = ref.current!.style;
    s.setProperty("--tilt-x", `${(0.5 - y) * max * 2}deg`);
    s.setProperty("--tilt-y", `${(x - 0.5) * max * 2}deg`);
    s.setProperty("--glare-x", `${x * 100}%`);
    s.setProperty("--glare-y", `${y * 100}%`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    const s = ref.current!.style;
    s.setProperty("--tilt-x", "0deg");
    s.setProperty("--tilt-y", "0deg");
  };
  return (
    <div {...props} ref={ref} onPointerMove={move} onPointerLeave={leave} className={cx("yo-tilt", className)}>
      <div className="yo-tilt__inner">{children}<span className="yo-tilt__glare" aria-hidden="true" /></div>
    </div>
  );
}
