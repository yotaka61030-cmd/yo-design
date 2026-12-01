import { useState, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import "./Avatar.css";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Person's name. Used for the initials fallback and the accessible label. When empty, `aria-label` (e.g. the email) is used and a person glyph is shown. */
  name: string;
  src?: string;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}

const SUFFIX = /^(jr|sr|ii|iii|iv|v|phd|md)\.?$/i;
const LETTER = /\p{L}/u;
const segmenter = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;

/** First letter-bearing grapheme of a word (so "🦊" or "👩🏽‍💻" never yields half a surrogate pair). */
function firstLetter(word: string) {
  const graphemes = segmenter ? Array.from(segmenter.segment(word), (s) => s.segment) : Array.from(word);
  return graphemes.find((g) => LETTER.test(g)) ?? "";
}

/** First + last word, skipping suffixes (Jr, III…) and words with no letters (emoji). */
export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter((w) => w && !SUFFIX.test(w) && LETTER.test(w));
  if (words.length === 0) return "";
  const first = firstLetter(words[0]);
  const last = words.length > 1 ? firstLetter(words[words.length - 1]) : "";
  return (first + last).toLocaleUpperCase();
}

/** Generic person glyph for when there's no image and no usable name. */
function PersonGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  );
}

/** Avatar — image with an initials fallback. */
export function Avatar({ name, src, size = "md", className, "aria-label": ariaLabel, ...props }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const text = initials(name);
  // An empty name must still give screen readers something; prefer an explicit aria-label (e.g. the email).
  const label = name.trim() || ariaLabel || "Unknown person";
  return (
    <span {...props} role="img" aria-label={label} data-size={size} className={cx("yo-avatar", className)}>
      {src && !failed ? (
        <img src={src} alt="" onError={() => setFailed(true)} />
      ) : text ? (
        <span aria-hidden="true">{text}</span>
      ) : (
        <PersonGlyph />
      )}
    </span>
  );
}
