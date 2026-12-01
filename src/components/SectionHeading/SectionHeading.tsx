import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils/cx";
import "./SectionHeading.css";

export interface SectionHeadingProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small label above the title, with a ring marker. */
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** Heading level. @default 2 */
  level?: 1 | 2 | 3;
  /** Use inverse colours on dark backgrounds. */
  inverse?: boolean;
}

/** SectionHeading — eyebrow + title + lead, sized from type tokens. */
export function SectionHeading({ eyebrow, title, lead, level = 2, inverse, className, ...props }: SectionHeadingProps) {
  const H = `h${level}` as const;
  return (
    <div {...props} data-level={level} data-inverse={inverse || undefined} className={cx("yo-section-heading", className)}>
      {eyebrow && <span className="yo-section-heading__eyebrow">{eyebrow}</span>}
      <H className="yo-section-heading__title">{title}</H>
      {lead && <p className="yo-section-heading__lead">{lead}</p>}
    </div>
  );
}
