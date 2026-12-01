/** Resolve a CSS custom property inside a throw-away element that carries data-theme. */
const probes = new Map<string, HTMLElement>();
export function resolveVar(cssVar: string, theme: "light" | "dark"): string {
  let el = probes.get(theme);
  if (!el) {
    el = document.createElement("div");
    el.dataset.theme = theme;
    el.style.display = "none";
    document.body.appendChild(el);
    probes.set(theme, el);
  }
  return getComputedStyle(el).getPropertyValue(cssVar).trim();
}

/** "{button.primary.background.default}" → "--button-primary-background-default" */
export const refToVar = (ref: string) => "--" + ref.replace(/^\{|\}$/g, "").replaceAll(".", "-");

export const isColor = (v: string) => /^(#|rgb|hsl|oklch|color\()/i.test(v);

function luminance(c: string) {
  const ctx = document.createElement("canvas").getContext("2d")!;
  ctx.fillStyle = "#000"; ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  const ch = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return { l: 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b), a: a / 255 };
}
/** WCAG contrast ratio; a transparent background falls back to `canvas`. */
export function contrast(fg: string, bg: string, canvas: string) {
  const b = luminance(bg);
  const back = b.a < 0.5 ? luminance(canvas).l : b.l;
  const f = luminance(fg).l;
  const [hi, lo] = f > back ? [f, back] : [back, f];
  return (hi + 0.05) / (lo + 0.05);
}
