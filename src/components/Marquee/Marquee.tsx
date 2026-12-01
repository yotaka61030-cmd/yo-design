import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import "./Marquee.css";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  /** Seconds for one full loop. @default 30 */
  duration?: number;
  /** Scroll right-to-left (default) or the reverse. */
  reverse?: boolean;
}

/** Marquee — an endless horizontal ticker. Pauses on hover; static under reduced motion. */
export function Marquee({ duration = 30, reverse, className, style, children, ...props }: MarqueeProps) {
  return (
    <div {...props} data-reverse={reverse || undefined} style={{ ...style, "--marquee-duration": `${duration}s` } as CSSProperties} className={cx("yo-marquee", className)}>
      <div className="yo-marquee__track">
        <div className="yo-marquee__group">{children}</div>
        <div className="yo-marquee__group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
