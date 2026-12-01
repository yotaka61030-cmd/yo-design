import {
  Button as RACButton,
  Disclosure,
  DisclosureGroup,
  DisclosurePanel,
  Heading,
  type DisclosureGroupProps,
  type DisclosureProps,
} from "react-aria-components";
import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import { withBase } from "../utils/cx";
import "./Accordion.css";

/** Accordion — built on React Aria `DisclosureGroup`. */
export function Accordion({ className, ...props }: DisclosureGroupProps) {
  return <DisclosureGroup {...props} className={withBase("yo-accordion", className)} />;
}

export interface AccordionItemProps extends Omit<DisclosureProps, "children"> {
  title: ReactNode;
  children: ReactNode;
}

export function AccordionItem({ title, children, className, ...props }: AccordionItemProps) {
  return (
    <Disclosure {...props} className={withBase("yo-accordion__item", className)}>
      <Heading level={3} className="yo-accordion__heading">
        <RACButton slot="trigger" className="yo-accordion__trigger">
          <span>{title}</span>
          <Icon name="chevron-down" aria-hidden="true" className="yo-accordion__icon" />
        </RACButton>
      </Heading>
      <DisclosurePanel className="yo-accordion__panel">{children}</DisclosurePanel>
    </Disclosure>
  );
}
