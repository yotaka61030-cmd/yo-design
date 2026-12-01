import {
  FieldError as RACFieldError,
  Label as RACLabel,
  Text,
  type FieldErrorProps,
  type LabelProps,
  type TextProps,
} from "react-aria-components";
import { cx, withBase } from "../utils/cx";
import "./Field.css";

/** Field label — styled with input/label tokens. */
export function Label({ className, ...props }: LabelProps) {
  return <RACLabel {...props} className={cx("yo-label", className)} />;
}

/** Helper text below a field. Linked to the field via aria-describedby automatically. */
export function Description({ className, ...props }: TextProps) {
  return <Text {...props} slot="description" className={cx("yo-description", className)} />;
}

/** Validation message. Only renders when the field is invalid. */
export function FieldError({ className, ...props }: FieldErrorProps) {
  return <RACFieldError {...props} className={withBase("yo-field-error", className)} />;
}
