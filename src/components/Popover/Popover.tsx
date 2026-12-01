import { Popover as RACPopover, type PopoverProps as RACPopoverProps } from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Popover.css";

export type PopoverProps = RACPopoverProps;

/** Popover — floating surface used by Select and Menu. Positioned and dismissed by React Aria. */
export function Popover({ className, offset = 6, ...props }: PopoverProps) {
  return <RACPopover {...props} offset={offset} className={withBase("yo-popover", className)} />;
}
