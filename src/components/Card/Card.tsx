import type { HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import "./Card.css";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Use "article" or "section" when the card is a standalone piece of content. @default "div" */
  as?: "div" | "article" | "section" | "li";
  /** Remove the shadow and keep only the border. */
  flat?: boolean;
}

/**
 * Card — a styled container (no behaviour, so not a React Aria component).
 * Compose with CardHeader, CardTitle, CardDescription, CardContent and CardFooter.
 */
export function Card({ as: Tag = "div", flat, className, ...props }: CardProps) {
  return <Tag {...props} data-flat={flat || undefined} className={cx("yo-card", className)} />;
}
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cx("yo-card__header", className)} />;
}
export function CardTitle({ className, level = 3, ...props }: HTMLAttributes<HTMLHeadingElement> & { level?: 2 | 3 | 4 | 5 | 6 }) {
  const H = `h${level}` as const;
  return <H {...props} className={cx("yo-card__title", className)} />;
}
export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={cx("yo-card__description", className)} />;
}
export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cx("yo-card__content", className)} />;
}
export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cx("yo-card__footer", className)} />;
}
