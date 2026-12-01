import { Separator as RACSeparator, type SeparatorProps } from "react-aria-components";
import { cx } from "../utils/cx";
import "./Separator.css";

/** Separator — built on React Aria `Separator` (role="separator"). */
export function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return <RACSeparator {...props} orientation={orientation} className={cx("yo-separator", className)} />;
}
