import type { ReactElement, ReactNode } from "react";
import {
  OverlayArrow,
  Tooltip as RACTooltip,
  TooltipTrigger,
  type TooltipProps as RACTooltipProps,
} from "react-aria-components";
import "./Tooltip.css";

export interface TooltipProps extends Omit<RACTooltipProps, "children"> {
  /** Tooltip text. Keep it short; tooltips can't hold interactive content. */
  content: ReactNode;
  /** A focusable React Aria element, e.g. `<Button>`. */
  children: ReactElement;
  /** Hover delay in ms. @default 600 */
  delay?: number;
  isDisabled?: boolean;
}

/**
 * Tooltip — built on React Aria `TooltipTrigger` + `Tooltip`.
 * Opens on hover after a delay and immediately on keyboard focus; Escape closes it.
 */
export function Tooltip({ content, children, delay = 600, isDisabled, placement = "top", offset = 8, ...props }: TooltipProps) {
  return (
    <TooltipTrigger delay={delay} isDisabled={isDisabled}>
      {children}
      <RACTooltip {...props} placement={placement} offset={offset} className="yo-tooltip">
        <OverlayArrow className="yo-tooltip__arrow">
          <svg width={10} height={6} viewBox="0 0 10 6" aria-hidden="true"><path d="M0 0 L5 6 L10 0" /></svg>
        </OverlayArrow>
        {content}
      </RACTooltip>
    </TooltipTrigger>
  );
}
