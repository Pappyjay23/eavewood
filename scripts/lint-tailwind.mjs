/**
 * Tailwind canonical-class lint.
 * Scans string literals in src/**\/*.{ts,tsx} for utility candidates that the
 * Tailwind v4 canonicalizer (editor diagnostic `suggestCanonicalClasses`)
 * would rewrite, and reports file:line  current  ->  canonical.
 *
 * Rules cover the Tailwind v4 canonical forms relevant to this codebase:
 * CSS-variable shorthand, typed arbitrary values, arbitrary-property to
 * utility mappings, math-function spacing, spacing-scale/radius aliases for
 * arbitrary pixel values, scale aliases, legacy utility names and colour/token
 * aliases. Zero dependencies, runs in milliseconds.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function listSourceFiles(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) listSourceFiles(full, out);
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

/** Extract whitespace-delimited tokens inside string literals, with lines.
 *  Template-literal `${…}` expressions are scanned too, so class strings inside
 *  nested ternaries (e.g. `${open ? "translate-y-[-2.5px]" : ""}`) are caught. */
function extractTokens(source) {
  const found = [];
  const newlines = [0];
  for (let k = 0; k < source.length; k++) {
    if (source[k] === "\n") newlines.push(k + 1);
  }
  const lineOf = (pos) => {
    let lo = 0;
    let hi = newlines.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (newlines[mid] <= pos) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
  const pushSegment = (start, end) => {
    let p = start;
    while (p < end) {
      while (p < end && /\s/.test(source[p])) p++;
      const s = p;
      while (p < end && !/\s/.test(source[p])) p++;
      if (p > s) found.push({ token: source.slice(s, p), line: lineOf(s) });
    }
  };
  let i = 0;
  const scanString = (quote) => {
    i++;
    const segStart = i;
    while (i < source.length && source[i] !== quote) {
      if (source[i] === "\\") {
        i += 2;
        continue;
      }
      i++;
    }
    pushSegment(segStart, i);
    i++;
  };
  const scanTemplate = () => {
    i++;
    let segStart = i;
    while (i < source.length) {
      const c = source[i];
      if (c === "\\") {
        i += 2;
        continue;
      }
      if (c === "`") {
        pushSegment(segStart, i);
        i++;
        return;
      }
      if (c === "$" && source[i + 1] === "{") {
        pushSegment(segStart, i);
        i += 2;
        i = scanCode(true); // positioned on the matching `}`
        i++;
        segStart = i;
        continue;
      }
      i++;
    }
  };
  const scanCode = (endsAtBrace = false) => {
    let depth = 0;
    while (i < source.length) {
      const c = source[i];
      if (endsAtBrace) {
        if (c === "{") {
          depth++;
          i++;
          continue;
        }
        if (c === "}") {
          if (depth === 0) return i;
          depth--;
          i++;
          continue;
        }
      }
      if (c === "/" && source[i + 1] === "/") {
        while (i < source.length && source[i] !== "\n") i++;
        continue;
      }
      if (c === "/" && source[i + 1] === "*") {
        i += 2;
        while (i < source.length && !(source[i] === "*" && source[i + 1] === "/")) {
          i++;
        }
        i += 2;
        continue;
      }
      if (c === '"' || c === "'") {
        scanString(c);
        continue;
      }
      if (c === "`") {
        scanTemplate();
        continue;
      }
      i++;
    }
    return i;
  };
  scanCode(false);
  return found;
}

/* --- Canonical rewrite rules (mirrors Tailwind v4 canonicalizer) ---------- */

const TEXT_VAR_ALIASES = {
  "--color-ui-80": "ui-80",
  "--color-muted": "muted",
};
const BG_VAR_ALIASES = {
  "--color-black": "black",
};
const BLUR_PX = {
  "4px": "xs",
  "8px": "sm",
  "12px": "md",
  "16px": "lg",
  "24px": "xl",
  "40px": "2xl",
  "64px": "3xl",
};
const LEADING = {
  "1.25": "tight",
  "1.375": "snug",
  "1.5": "normal",
  "1.625": "relaxed",
  "2": "loose",
};
const TRACKING = {
  "-0.05em": "tighter",
  "-0.025em": "tight",
  "0.025em": "wide",
  "0.05em": "wider",
  "0.1em": "widest",
};
const MASK_REPEAT = {
  "no-repeat": "mask-no-repeat",
  repeat: "mask-repeat",
  "repeat-x": "mask-repeat-x",
  "repeat-y": "mask-repeat-y",
  space: "mask-repeat-space",
  round: "mask-repeat-round",
};
const MASK_COMPOSITE = {
  add: "mask-add",
  subtract: "mask-subtract",
  intersect: "mask-intersect",
  exclude: "mask-exclude",
};
const BG_REPEAT = {
  "no-repeat": "bg-no-repeat",
  repeat: "bg-repeat",
  "repeat-x": "bg-repeat-x",
  "repeat-y": "bg-repeat-y",
  space: "bg-repeat-space",
  round: "bg-repeat-round",
};
/** Tailwind v4 radius scale tokens (rem → px at a 16px root). */
const RADIUS_PX = {
  2: "xs",
  4: "sm",
  6: "md",
  8: "lg",
  12: "xl",
  16: "2xl",
  24: "3xl",
  32: "4xl",
};
/** Width utilities prefer matching container tokens over spacing numbers. */
const CONTAINER_WIDTH_PX = {
  448: "md",
  512: "lg",
  576: "xl",
  672: "2xl",
  768: "3xl",
  896: "4xl",
  1024: "5xl",
  1152: "6xl",
  1280: "7xl",
};
/** Utilities whose arbitrary pixel values canonicalize onto the spacing scale. */
const SPACING_UTIL =
  "(?:p[trblxyse]?|m[trblxyse]?|gap(?:-[xy])?|space-[xy]|w|h|min-w|min-h|max-w|max-h|size|basis|top|right|bottom|left|inset(?:-[xy])?|translate-[xy]|leading)";
const SPACING_PX_RE = new RegExp(`^(-?)(${SPACING_UTIL})-\\[(-?)(\\d+)px\\]$`);
const SPACING_CALC_REM_RE = new RegExp(
  `^(${SPACING_UTIL})-\\[calc\\((\\d+(?:\\.\\d+)?)rem\\+(\\d+(?:\\.\\d+)?)rem\\)\\]$`,
);

/** Split leading variant chain (`tall:`, `lg:`, `before:`) from the utility. */
function splitVariants(token) {
  let depth = 0;
  let cut = -1;
  for (let i = 0; i < token.length; i++) {
    const c = token[i];
    if (c === "[" || c === "(") depth++;
    else if (c === "]" || c === ")") depth--;
    else if (c === ":" && depth === 0) cut = i;
  }
  if (cut === -1) return ["", token];
  return [token.slice(0, cut + 1), token.slice(cut + 1)];
}

function canonicalBase(base) {
  // Arbitrary property `[prop:value]`
  let m = /^\[([a-z-]+):(.+)\]$/.exec(base);
  if (m) {
    const [, prop, value] = m;
    if (prop === "mask-image") {
      if (value === "none") return "mask-none";
      const v = /^var\((--[a-z0-9-]+)\)$/.exec(value);
      if (v) return `mask-(${v[1]})`;
      return `mask-[${value}]`;
    }
    if (prop === "mask-size") return `mask-size-[${value}]`;
    if (prop === "mask-position") {
      return value === "center" ? "mask-center" : base;
    }
    if (prop === "mask-repeat" && MASK_REPEAT[value]) return MASK_REPEAT[value];
    if (prop === "mask-composite" && MASK_COMPOSITE[value]) {
      return MASK_COMPOSITE[value];
    }
    if (prop === "background-image") {
      if (/^(?:linear|radial|conic)-gradient\(/.test(value)) {
        return `bg-[${value}]`;
      }
      return base;
    }
    if (prop === "background-repeat" && BG_REPEAT[value]) {
      return BG_REPEAT[value];
    }
    if (prop === "background-size") return `bg-size-[${value}]`;
    if (prop === "background-position") return `bg-position-[${value}]`;
    if (prop === "background-clip" && value === "text") return "bg-clip-text";
    if (prop === "container-type" && value === "size") return "@container-size";
    return base;
  }

  // Radius scale: rounded-t-[12px] -> rounded-t-xl (only exact radius tokens;
  // rounded-[5px] / rounded-[14px] have no alias and stay arbitrary)
  m = /^rounded(?:-(?:t|r|b|l|s|e|tl|tr|bl|br|ss|se|es|ee))?-\[(\d+)px\]$/.exec(
    base,
  );
  if (m && RADIUS_PX[Number(m[1])]) {
    return base.replace(/\[(\d+)px\]$/, RADIUS_PX[Number(m[1])]);
  }

  // Spacing scale (1 unit = 0.25rem = 4px): h-[30px] -> h-7.5,
  // max-w-[350px] -> max-w-87.5, w-[1px] -> w-px, -mt-[4px] / mt-[-4px] -> -mt-1
  m = SPACING_PX_RE.exec(base);
  if (m && Number(m[4]) > 0) {
    const [, outerNeg, util, innerNeg, pxText] = m;
    const px = Number(pxText);
    const negative = (outerNeg === "-") !== (innerNeg === "-");
    let value;
    if (
      !negative &&
      (util === "w" || util === "min-w" || util === "max-w") &&
      CONTAINER_WIDTH_PX[px]
    ) {
      value = CONTAINER_WIDTH_PX[px];
    } else if (px === 1) {
      value = "px";
    } else {
      value = String(px / 4);
    }
    return `${negative ? "-" : ""}${util}-${value}`;
  }

  // Simple rem sums simplify onto the spacing scale: pt-[calc(3.5rem+1.25rem)] -> pt-19
  m = SPACING_CALC_REM_RE.exec(base);
  if (m) return `${m[1]}-${String((Number(m[2]) + Number(m[3])) * 4)}`;

  // Arbitrary z-index: z-[1] -> z-1
  m = /^z-\[(\d+)\]$/.exec(base);
  if (m) return `z-${m[1]}`;

  // Negative arbitrary spacing: -mb-[0.14em] -> mb-[-0.14em]
  m = /^-((?:m[trblxy]?|p[trblxy]?|top|right|bottom|left|inset(?:-x|-y)?|gap(?:-x|-y)?|space-[xy]|translate-[xy]))-\[([^\]]+)\]$/.exec(
    base,
  );
  if (m && !m[2].startsWith("-")) return `${m[1]}-[-${m[2]}]`;

  // Arbitrary aspect ratio
  m = /^aspect-\[(\d+)\/(\d+)\]$/.exec(base);
  if (m) {
    if (m[1] === "16" && m[2] === "9") return "aspect-video";
    return `aspect-${m[1]}/${m[2]}`;
  }

  // CSS variable shorthand in arbitrary utilities
  m = /^bg-\[(?:color:)?var\((--[a-z0-9-]+)\)\]$/.exec(base);
  if (m) return BG_VAR_ALIASES[m[1]] ? `bg-${BG_VAR_ALIASES[m[1]]}` : `bg-(${m[1]})`;
  m = /^text-\[(?:color:)?var\((--[a-z0-9-]+)\)\]$/.exec(base);
  if (m) return TEXT_VAR_ALIASES[m[1]] ? `text-${TEXT_VAR_ALIASES[m[1]]}` : `text-(${m[1]})`;
  m = /^([a-z-]+)-\[var\((--[a-z0-9-]+)\)\]$/.exec(base);
  if (m) return `${m[1]}-(${m[2]})`;

  // Typed arbitrary text values
  m = /^text-\[length:(.+)\]$/.exec(base);
  if (m) {
    const v = /^var\((--[a-z0-9-]+)\)$/.exec(m[1]);
    if (v) return `text-(length:${v[1]})`;
    return `text-[${m[1]}]`;
  }

  // Scale aliases for arbitrary values
  m = /^(backdrop-)?blur-\[([^\]]+)\]$/.exec(base);
  if (m && BLUR_PX[m[2]]) return `${m[1] ?? ""}blur-${BLUR_PX[m[2]]}`;
  m = /^leading-\[([^\]]+)\]$/.exec(base);
  if (m && LEADING[m[1]]) return `leading-${LEADING[m[1]]}`;
  m = /^tracking-\[([^\]]+)\]$/.exec(base);
  if (m && TRACKING[m[1]]) return `tracking-${TRACKING[m[1]]}`;
  if (base === "[scrollbar-width:none]") return "scrollbar-none";

  // Legacy utility names
  if (/^flex-shrink-/.test(base)) return base.replace(/^flex-shrink-/, "shrink-");
  if (/^flex-grow-/.test(base)) return base.replace(/^flex-grow-/, "grow-");
  if (/^bg-gradient-to-/.test(base)) {
    return base.replace(/^bg-gradient-to-/, "bg-linear-to-");
  }
  if (base === "overflow-ellipsis") return "text-ellipsis";
  if (base === "break-words") return "wrap-break-word";
  if (base === "order-none") return "order-0";
  if (/^start-(?!ing)/.test(base)) return base.replace(/^start-/, "inset-s-");
  if (/^end-(?!ing)/.test(base)) return base.replace(/^end-/, "inset-e-");

  return base;
}

function canonical(token) {
  let out = token;

  // `[@supports_not_(...)]:` -> `not-[@supports_(...)]:`
  out = out.replace(
    /\[@supports_not_\((.+?)\)\]/g,
    (_, condition) => `not-[@supports_(${condition})]`,
  );

  // Canonical math spacing inside arbitrary values: remove underscore
  // separators around + / - inside calc()/min()/max()/clamp() (Tailwind emits
  // spaces in the compiled CSS).
  if (/\[[^\]]*(?:_\+_|_-_)[^\]]*\]/.test(out)) {
    out = out.replace(/_\+_/g, "+").replace(/_-_/g, "-");
  }

  const [prefix, base] = splitVariants(out);
  return prefix + canonicalBase(base);
}

const files = listSourceFiles(path.join(root, "src")).sort();
const matches = [];
for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const { token, line } of extractTokens(source)) {
    const next = canonical(token);
    if (next !== token) {
      matches.push({
        file: path.relative(root, file).replaceAll("\\", "/"),
        line,
        token,
        next,
      });
    }
  }
}

if (matches.length) {
  console.error(`Tailwind canonical classes: ${matches.length} suggestion(s):\n`);
  for (const m of matches) {
    console.error(`  ${m.file}:${m.line}  ${m.token}  →  ${m.next}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Tailwind canonical classes: clean (${files.length} source files checked).`,
  );
}
