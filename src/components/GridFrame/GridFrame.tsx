import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./GridFrame.css";

export interface GridFrameProps extends HTMLAttributes<HTMLElement> {
  /** Mono label at the top-left, e.g. "02 — Services". */
  label?: ReactNode;
  /** Mono meta at the top-right, e.g. coordinates or a count. */
  meta?: ReactNode;
  /** Number of faint column guides. @default 4 */
  columns?: number;
}

/** GridFrame — a blueprint-style section: hairline column guides, crosshair corners and mono labels. */
export function GridFrame({ label, meta, columns = 4, className, children, style, ...props }: GridFrameProps) {
  return (
    <section {...props} style={{ ...style, ["--grid-cols" as string]: columns }} className={cx("yo-grid-frame", className)}>
      <span className="yo-grid-frame__cross" data-pos="tl" aria-hidden="true" />
      <span className="yo-grid-frame__cross" data-pos="tr" aria-hidden="true" />
      {(label || meta) && (
        <div className="yo-grid-frame__bar">
          <span>{label}</span>
          <span>{meta}</span>
        </div>
      )}
      {children}
    </section>
  );
}
