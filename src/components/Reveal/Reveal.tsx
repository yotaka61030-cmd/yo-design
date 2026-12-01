import { useEffect, useRef, type CSSProperties, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import "./Reveal.css";

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  /** Delay in ms, for staggering siblings. @default 0 */
  delay?: number;
}

/** Reveal — fades and lifts content in the first time it scrolls into view. */
export function Reveal({ delay = 0, className, style, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.visible = ""; io.disconnect(); }
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div {...props} ref={ref} style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties} className={cx("yo-reveal", className)} />;
}
