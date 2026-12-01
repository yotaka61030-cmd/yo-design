import type { ReactNode } from "react";
import { Switch as RACSwitch, type SwitchProps as RACSwitchProps } from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Switch.css";

export interface SwitchProps extends Omit<RACSwitchProps, "children"> {
  children?: ReactNode;
}

/** Switch — built on React Aria `Switch`. Use for settings that apply immediately. */
export function Switch({ className, children, ...props }: SwitchProps) {
  return (
    <RACSwitch {...props} className={withBase("yo-switch", className)}>
      <span className="yo-switch__track" aria-hidden="true">
        <span className="yo-switch__thumb" />
      </span>
      {children && <span>{children}</span>}
    </RACSwitch>
  );
}
