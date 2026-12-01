import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./Badge.css";

export type BadgeVariant = "success" | "warning" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Status colour from badge/{variant} tokens. @default "info" */
  variant?: BadgeVariant;
  /** Show a leading status dot. */
  dot?: boolean;
  /** Leading icon (sized by badge/icon-size). */
  icon?: ReactNode;
}

/**
 * Badge — a static status label (no behaviour, so not a React Aria component).
 * Don't rely on colour alone: the text should say the status.
 */
export function Badge({ variant = "info", dot, icon, className, children, title, ...props }: BadgeProps) {
  // Long statuses truncate when space runs out; keep the full text reachable on hover.
  return (
    <span {...props} title={title ?? (typeof children === "string" ? children : undefined)} data-variant={variant} className={cx("yo-badge", className)}>
      {dot && <span className="yo-badge__dot" aria-hidden="true" />}
      {icon}
      <span className="yo-badge__label">{children}</span>
    </span>
  );
}
