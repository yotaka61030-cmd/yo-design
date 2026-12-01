import { Button as RACButton, type ButtonProps as RACButtonProps } from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends RACButtonProps {
  /** Visual style. @default "primary" */
  variant?: ButtonVariant;
  /** Padding scale from button/{sm,md,lg} tokens. @default "md" */
  size?: ButtonSize;
  /** Square button for a single icon. Pass `aria-label`. */
  iconOnly?: boolean;
  /** Stretch to the container width. */
  fullWidth?: boolean;
}

/**
 * Button — built on React Aria `Button`.
 * Handles press (mouse, touch, keyboard), focus-visible and `isPending` loading states.
 */
export function Button({ variant = "primary", size = "md", iconOnly, fullWidth, className, children, ...props }: ButtonProps) {
  return (
    <RACButton
      {...props}
      data-variant={variant}
      data-size={size}
      data-icon-only={iconOnly || undefined}
      data-full-width={fullWidth || undefined}
      className={withBase("yo-button", className)}
    >
      {(renderProps) => (
        <>
          {renderProps.isPending && <span className="yo-button__spinner" aria-hidden="true" />}
          <span className="yo-button__content">
            {typeof children === "function" ? children(renderProps) : children}
          </span>
        </>
      )}
    </RACButton>
  );
}
