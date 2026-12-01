/** Join class names, skipping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Merge a base class with a React Aria `className` prop, which may be a string
 * or a function of render props (e.g. `({ isSelected }) => ...`).
 */
export function withBase<V>(
  base: string,
  className: string | ((values: V) => string) | undefined,
): string | ((values: V) => string) {
  return typeof className === "function" ? (values: V) => cx(base, className(values)) : cx(base, className);
}
