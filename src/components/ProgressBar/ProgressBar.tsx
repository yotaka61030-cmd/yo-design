import type { ReactNode } from "react";
import { ProgressBar as RACProgressBar, type ProgressBarProps as RACProgressBarProps } from "react-aria-components";
import { Label } from "../Field/Field";
import { withBase } from "../utils/cx";
import "./ProgressBar.css";

export interface ProgressBarProps extends RACProgressBarProps {
  label?: ReactNode;
  /** Show the formatted value next to the label. @default true */
  showValue?: boolean;
}

/** ProgressBar — built on React Aria `ProgressBar`. Omit `value` (or set `isIndeterminate`) for unknown progress. */
export function ProgressBar({ label, showValue = true, className, ...props }: ProgressBarProps) {
  return (
    <RACProgressBar {...props} className={withBase("yo-progress", className)}>
      {({ percentage, valueText, isIndeterminate }) => (
        <>
          {(label || showValue) && (
            <div className="yo-progress__header">
              {label && <Label>{label}</Label>}
              {showValue && !isIndeterminate && <span className="yo-progress__value">{valueText}</span>}
            </div>
          )}
          <div className="yo-progress__track">
            <div className="yo-progress__fill" style={isIndeterminate ? undefined : { width: `${percentage}%` }} />
          </div>
        </>
      )}
    </RACProgressBar>
  );
}
