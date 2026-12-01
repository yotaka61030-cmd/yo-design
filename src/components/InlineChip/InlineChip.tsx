import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./InlineChip.css";

export interface InlineChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Leading visual — an icon, an emoji or an <img>. */
  visual?: ReactNode;
  /** Filled brand pill instead of an outline. */
  solid?: boolean;
}

/** InlineChip — a pill that sits inside large headline text and scales with it (em-based). */
export function InlineChip({ visual, solid, className, children, ...props }: InlineChipProps) {
  return (
    <span {...props} data-solid={solid || undefined} className={cx("yo-inline-chip", className)}>
      {visual && <span className="yo-inline-chip__visual">{visual}</span>}
      {children}
    </span>
  );
}
