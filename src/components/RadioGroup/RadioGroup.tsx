import type { ReactNode } from "react";
import {
  Radio as RACRadio,
  RadioGroup as RACRadioGroup,
  type RadioGroupProps as RACRadioGroupProps,
  type RadioProps as RACRadioProps,
  type ValidationResult,
} from "react-aria-components";
import { Description, FieldError, Label } from "../Field/Field";
import { withBase } from "../utils/cx";
import "./RadioGroup.css";

export interface RadioGroupProps extends Omit<RACRadioGroupProps, "children"> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
  children?: ReactNode;
}

/** RadioGroup — built on React Aria `RadioGroup`. Arrow keys move between options. */
export function RadioGroup({ label, description, errorMessage, children, className, ...props }: RadioGroupProps) {
  return (
    <RACRadioGroup {...props} className={withBase("yo-choice-group", className)}>
      {label && <Label>{label}</Label>}
      <div className="yo-choice-group__items" data-orientation={props.orientation ?? "vertical"}>{children}</div>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </RACRadioGroup>
  );
}

export interface RadioProps extends Omit<RACRadioProps, "children"> {
  children?: ReactNode;
}

/** Radio — one option inside a RadioGroup. */
export function Radio({ className, children, ...props }: RadioProps) {
  return (
    <RACRadio {...props} className={withBase("yo-radio", className)}>
      <span className="yo-radio__circle" aria-hidden="true" />
      {children}
    </RACRadio>
  );
}
