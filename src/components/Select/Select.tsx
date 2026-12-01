import type { ReactNode } from "react";
import {
  Button as RACButton,
  ListBox,
  ListBoxItem,
  Select as RACSelect,
  SelectValue,
  type ListBoxItemProps,
  type SelectProps as RACSelectProps,
  type ValidationResult,
} from "react-aria-components";
import { Icon } from "../Icon/Icon";
import { Description, FieldError, Label } from "../Field/Field";
import { Popover } from "../Popover/Popover";
import { withBase } from "../utils/cx";
import "../TextField/TextField.css";
import "./Select.css";

export interface SelectProps<T extends object> extends Omit<RACSelectProps<T>, "children"> {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: string | ((validation: ValidationResult) => string);
  /** Static `<SelectItem>` children, or a render function used with `items`. */
  children: ReactNode | ((item: T) => ReactNode);
  items?: Iterable<T>;
  /** Shown in the open listbox when there are no options. @default "No options" */
  emptyMessage?: ReactNode;
}

/**
 * Select — built on React Aria `Select`. A button that opens a listbox.
 * Supports typeahead, keyboard navigation and native form submission.
 */
export function Select<T extends object>({ label, description, errorMessage, children, items, placeholder, emptyMessage = "No options", className, ...props }: SelectProps<T>) {
  return (
    <RACSelect {...props} placeholder={placeholder} className={withBase("yo-field yo-select", className)}>
      {label && (
        <Label>
          {label}
          {props.isRequired && <span className="yo-required" aria-hidden="true">*</span>}
        </Label>
      )}
      <RACButton className="yo-input-wrap yo-select__trigger">
        <SelectValue className="yo-select__value" />
        <Icon name="chevron-down" className="yo-select__chevron" />
      </RACButton>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
      <Popover>
        <ListBox items={items} className="yo-list" renderEmptyState={() => <div className="yo-list-empty">{emptyMessage}</div>}>
          {children}
        </ListBox>
      </Popover>
    </RACSelect>
  );
}

/** One option in a Select. Use `id` for the value and `textValue` when children aren't plain text. */
export function SelectItem({ className, children, ...props }: ListBoxItemProps) {
  return (
    <ListBoxItem
      {...props}
      textValue={props.textValue ?? (typeof children === "string" ? children : undefined)}
      className={withBase("yo-list-item", className)}
    >
      {(renderProps) => (
        <>
          <span className="yo-list-item__label">{typeof children === "function" ? children(renderProps) : children}</span>
          {renderProps.isSelected && <Icon name="check" className="yo-list-item__check" />}
        </>
      )}
    </ListBoxItem>
  );
}
