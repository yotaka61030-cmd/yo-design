import { Link as RACLink, type LinkProps as RACLinkProps } from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Link.css";

export interface LinkProps extends RACLinkProps {
  /** "inline" is underlined for use inside text; "standalone" underlines on hover. @default "inline" */
  variant?: "inline" | "standalone";
}

/** Link — built on React Aria `Link`. Renders `<a>` when `href` is set, otherwise a `<span role="link">`. */
export function Link({ variant = "inline", className, ...props }: LinkProps) {
  return <RACLink {...props} data-variant={variant} className={withBase("yo-link", className)} />;
}
