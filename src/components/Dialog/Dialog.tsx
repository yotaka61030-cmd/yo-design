import type { ReactNode } from "react";
import {
  Dialog as RACDialog,
  DialogTrigger,
  Heading,
  Modal,
  ModalOverlay,
  type DialogProps as RACDialogProps,
  type DialogTriggerProps,
} from "react-aria-components";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import { cx } from "../utils/cx";
import "./Dialog.css";

export { DialogTrigger };
export type { DialogTriggerProps };

export interface DialogProps extends Omit<RACDialogProps, "children"> {
  /** Heading text. Becomes the dialog's accessible name. */
  title: ReactNode;
  /** Body content, or a function receiving `close`. */
  children?: ReactNode | ((opts: { close: () => void }) => ReactNode);
  /** Buttons row. Receives `close` when given a function. */
  footer?: ReactNode | ((opts: { close: () => void }) => ReactNode);
  /** Close when clicking the scrim. @default true (false for alertdialog) */
  isDismissable?: boolean;
  /** Show the × close button. @default true */
  showCloseButton?: boolean;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Controlled open state (when used without DialogTrigger). */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * Dialog — built on React Aria `ModalOverlay` + `Modal` + `Dialog`.
 * Traps focus, restores it on close, closes with Escape and hides content behind from screen readers.
 * Use `role="alertdialog"` for confirmations that need an explicit choice.
 */
export function Dialog({
  title,
  children,
  footer,
  isDismissable,
  showCloseButton = true,
  size = "md",
  isOpen,
  onOpenChange,
  className,
  ...props
}: DialogProps) {
  const dismissable = isDismissable ?? props.role !== "alertdialog";
  return (
    <ModalOverlay isDismissable={dismissable} isOpen={isOpen} onOpenChange={onOpenChange} className="yo-dialog-overlay">
      <Modal className="yo-dialog-modal" data-size={size}>
        <RACDialog {...props} className={cx("yo-dialog", typeof className === "string" ? className : undefined)}>
          {({ close }) => (
            <>
              <div className="yo-dialog__header">
                <Heading slot="title" className="yo-dialog__title">{title}</Heading>
                {showCloseButton && (
                  <Button variant="ghost" size="sm" iconOnly aria-label="Close" onPress={close} className="yo-dialog__close">
                    <Icon name="close" />
                  </Button>
                )}
              </div>
              {children && <div className="yo-dialog__body">{typeof children === "function" ? children({ close }) : children}</div>}
              {footer && <div className="yo-dialog__footer">{typeof footer === "function" ? footer({ close }) : footer}</div>}
            </>
          )}
        </RACDialog>
      </Modal>
    </ModalOverlay>
  );
}
