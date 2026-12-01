import type { ReactNode } from "react";
import {
  Checkbox as RACCheckbox,
  CheckboxGroup as RACCheckboxGroup,
  type CheckboxGroupProps as RACCheckboxGroupProps,
  type CheckboxProps as RACCheckboxProps,
  type ValidationResult,
} from "react-aria-components";
import { Icon } from "../Icon/Icon";
import { Description, FieldError, Label } from "../Field/Field";
import { withBase } from "../utils/cx";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<RACCheckboxProps, "children"> {
  children?: ReactNode;
}

/** Checkbox — built on React Aria `Checkbox`. Supports indeterminate state. */
export function Checkbox({ className, children, ...props }: CheckboxProps) {
  return (
    <RACCheckbox {...props} className={withBase("yo-checkbox", className)}>
      {({ isSelected, isIndeterminate }) => (
        <>
          <span className="yo-checkbox__box" aria-hidden="true">
            {isIndeterminate ? <Icon name="minus" size={14} strokeWidth={2.5} /> : isSelected ? <Icon name="check" size={14} strokeWidth={2.5} /> : null}
          </span>
          {children && <span className="yo-checkbox__label">{children}</span>}
        </>
      )}
    </RACCheckbox>
  );
}

export interface CheckboxGroupProps extends Omit<RACCheckboxGroupProps, "children"> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
  children?: ReactNode;
  /** @default "vertical" */
  orientation?: "vertical" | "horizontal";
}

/** CheckboxGroup — a labelled set of checkboxes with shared validation. */
export function CheckboxGroup({ label, description, errorMessage, children, orientation = "vertical", className, ...props }: CheckboxGroupProps) {
  return (
    <RACCheckboxGroup {...props} className={withBase("yo-choice-group", className)}>
      {label && <Label>{label}</Label>}
      <div className="yo-choice-group__items" data-orientation={orientation}>{children}</div>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </RACCheckboxGroup>
  );
}
