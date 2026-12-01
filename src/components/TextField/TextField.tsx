import type { ReactNode } from "react";
import {
  Input,
  TextArea,
  TextField as RACTextField,
  type TextFieldProps as RACTextFieldProps,
  type ValidationResult,
} from "react-aria-components";
import { Description, FieldError, Label } from "../Field/Field";
import { withBase } from "../utils/cx";
import "./TextField.css";

export interface TextFieldProps extends RACTextFieldProps {
  label?: ReactNode;
  description?: ReactNode;
  /** Error text, or a function of the validation result. Shown when `isInvalid` or native validation fails. */
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  /** Render a multi-line `<textarea>`. */
  multiline?: boolean;
  /** Rows for multiline. @default 3 */
  rows?: number;
  /** Decorative icon or element inside the input, before the text. */
  startAdornment?: ReactNode;
}

/**
 * TextField — built on React Aria `TextField`.
 * Label, description and error are wired to the input with the right ARIA attributes.
 */
export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  multiline,
  rows = 3,
  startAdornment,
  className,
  ...props
}: TextFieldProps) {
  return (
    <RACTextField {...props} className={withBase("yo-field", className)}>
      {label && (
        <Label>
          {label}
          {props.isRequired && <span className="yo-required" aria-hidden="true">*</span>}
        </Label>
      )}
      <div className="yo-input-wrap" data-multiline={multiline || undefined}>
        {startAdornment && <span className="yo-input-adornment">{startAdornment}</span>}
        {multiline ? (
          <TextArea className="yo-input" placeholder={placeholder} rows={rows} />
        ) : (
          <Input className="yo-input" placeholder={placeholder} />
        )}
      </div>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </RACTextField>
  );
}
