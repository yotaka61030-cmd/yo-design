import type { SVGProps } from "react";

/**
 * Minimal inline icon set drawn in the Solar "Linear" style
 * (1.5px stroke, rounded caps). Size follows --icon-size by default.
 */
export type IconName = "chevron-down" | "check" | "minus" | "close" | "plus" | "info" | "search" | "more" | "trash" | "edit" | "copy";

const paths: Record<IconName, string> = {
  "chevron-down": "M19 9l-7 6-7-6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  minus: "M6 12h12",
  close: "M18 6L6 18M6 6l12 12",
  plus: "M12 5v14M5 12h14",
  info: "M12 17v-6M12 7.5v-.5M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z",
  search: "M20.5 20.5L17 17M19 11a8 8 0 11-16 0 8 8 0 0116 0z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  trash: "M20.5 6h-17M18.83 8.5l-.46 6.9c-.18 2.65-.27 3.98-1.13 4.79-.87.81-2.2.81-4.86.81h-.77c-2.66 0-3.99 0-4.86-.81-.86-.81-.95-2.14-1.13-4.79L5.17 8.5M9.17 4a3 3 0 015.66 0",
  edit: "M14.36 4.08l1.06-1.06a2.25 2.25 0 113.18 3.18l-1.06 1.06m-3.18-3.18L5.3 13.17a5 5 0 00-1.24 2.06L3 20l4.77-1.06a5 5 0 002.06-1.24l8.69-8.71m-3.18-3.18l3.18 3.18",
  copy: "M6 11c0-2.83 0-4.24.88-5.12C7.76 5 9.17 5 12 5h3c2.83 0 4.24 0 5.12.88.88.88.88 2.29.88 5.12v5c0 2.83 0 4.24-.88 5.12-.88.88-2.29.88-5.12.88h-3c-2.83 0-4.24 0-5.12-.88C6 20.24 6 18.83 6 16v-5zM6 19a3 3 0 01-3-3v-6c0-3.77 0-5.66 1.17-6.83C5.34 2 7.23 2 11 2h4a3 3 0 013 3",
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  /** Pixel size. Defaults to var(--icon-size). */
  size?: number | string;
  /** Accessible label. Without it the icon is decorative (aria-hidden). */
  label?: string;
}

export function Icon({ name, size, label, style, ...rest }: IconProps) {
  const dim = size ?? "var(--icon-size)";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "more" ? 2.5 : 1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={typeof dim === "number" ? dim : undefined}
      height={typeof dim === "number" ? dim : undefined}
      style={{ width: dim, height: dim, flex: "none", ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export const iconNames = Object.keys(paths) as IconName[];
