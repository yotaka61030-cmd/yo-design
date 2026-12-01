import type { ReactNode } from "react";
import {
  Menu as RACMenu,
  MenuItem as RACMenuItem,
  MenuSection as RACMenuSection,
  MenuTrigger,
  Header,
  Separator,
  type MenuItemProps as RACMenuItemProps,
  type MenuProps as RACMenuProps,
  type MenuTriggerProps,
} from "react-aria-components";
import { Popover } from "../Popover/Popover";
import { withBase } from "../utils/cx";

export { MenuTrigger };
export type { MenuTriggerProps };

export interface MenuProps<T extends object> extends RACMenuProps<T> {
  /** Popover placement relative to the trigger. @default "bottom start" */
  placement?: "bottom start" | "bottom end" | "top start" | "top end" | "bottom" | "top";
}

/**
 * Menu — built on React Aria `Menu`. Place inside `<MenuTrigger>` after a Button.
 * Supports keyboard navigation, typeahead and single/multiple selection.
 */
export function Menu<T extends object>({ placement = "bottom start", className, ...props }: MenuProps<T>) {
  return (
    <Popover placement={placement}>
      <RACMenu {...props} className={withBase("yo-list", className)} />
    </Popover>
  );
}

export interface MenuItemProps extends Omit<RACMenuItemProps, "children"> {
  children?: ReactNode;
  /** Icon shown before the label. */
  icon?: ReactNode;
  /** Keyboard shortcut hint shown on the right (visual only). */
  shortcut?: string;
  /** Destructive styling. */
  isDanger?: boolean;
}

export function MenuItem({ icon, shortcut, isDanger, children, className, ...props }: MenuItemProps) {
  return (
    <RACMenuItem
      {...props}
      textValue={props.textValue ?? (typeof children === "string" ? children : undefined)}
      data-danger={isDanger || undefined}
      className={withBase("yo-list-item", className)}
    >
      {icon}
      <span className="yo-list-item__label">{children}</span>
      {shortcut && <kbd className="yo-list-item__kbd">{shortcut}</kbd>}
    </RACMenuItem>
  );
}

export function MenuSection({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <RACMenuSection>
      {title && <Header className="yo-list-section-header">{title}</Header>}
      {children}
    </RACMenuSection>
  );
}

export function MenuSeparator() {
  return <Separator className="yo-list-separator" />;
}
