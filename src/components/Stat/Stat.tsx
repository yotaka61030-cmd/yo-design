import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Stat.css";

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  value: ReactNode;
  label: ReactNode;
  inverse?: boolean;
}

/** Stat — a key figure with a caption. */
export function Stat({ value, label, inverse, className, ...props }: StatProps) {
  return (
    <div {...props} data-inverse={inverse || undefined} className={cx("yo-stat", className)}>
      <span className="yo-stat__value">{value}</span>
      <span className="yo-stat__label">{label}</span>
    </div>
  );
}
