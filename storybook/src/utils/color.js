/**
 * Shared colour math for live contrast testing (WCAG 2.1). Hex parsing here
 * must expand 3/4-digit shorthand (#fff3 -> #ffffff33) before reading
 * channels — the production build's CSS minifier emits shorthand whenever a
 * colour's digit pairs repeat, and failing to expand it was the exact bug
 * fixed in ColorRampUI.jsx's contrastTextColor (PR #63).
 */

/** Expands `#rgb`/`#rgba` shorthand to full `#rrggbb`/`#rrggbbaa` length; passes 6/8-digit hex through unchanged. Returns null for anything else. */
export function expandHex(hex) {
  if (!hex?.startsWith('#')) return null;
  let c = hex.slice(1);
  if (c.length === 3 || c.length === 4) c = [...c].map((ch) => ch + ch).join('');
  return c.length === 6 || c.length === 8 ? c : null;
}

/** Parses a (possibly shorthand) hex colour into {r,g,b,a} (0-255 channels, alpha 0-1). */
export function hexToRgba(hex) {
  const c = expandHex(hex);
  if (!c) return null;
  return {
    r: parseInt(c.substring(0, 2), 16),
    g: parseInt(c.substring(2, 4), 16),
    b: parseInt(c.substring(4, 6), 16),
    a: c.length === 8 ? parseInt(c.substring(6, 8), 16) / 255 : 1,
  };
}

/** Composites a translucent {r,g,b,a} colour over an opaque {r,g,b} background, returning the resulting opaque {r,g,b}. */
export function compositeOverRgb(fg, bg) {
  return {
    r: fg.a * fg.r + (1 - fg.a) * bg.r,
    g: fg.a * fg.g + (1 - fg.a) * bg.g,
    b: fg.a * fg.b + (1 - fg.a) * bg.b,
  };
}

/** WCAG relative luminance of an opaque {r,g,b} colour (0-255 channels). */
export function relativeLuminance({ r, g, b }) {
  const lin = (v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
}

/** WCAG contrast ratio (1-21) between two opaque {r,g,b} colours. */
export function contrastRatio(rgbA, rgbB) {
  const lA = relativeLuminance(rgbA);
  const lB = relativeLuminance(rgbB);
  const [lighter, darker] = lA > lB ? [lA, lB] : [lB, lA];
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Contrast ratio between a (possibly translucent) foreground hex and a
 * (possibly translucent) background hex, with the background composited
 * over `pageBg` first — matching how a translucent Overlay token actually
 * renders over the surface underneath it, rather than a raw/abstract value.
 */
export function tokenContrastRatio(fgHex, bgHex, pageBg = { r: 255, g: 255, b: 255 }) {
  const fg = hexToRgba(fgHex);
  const bgRaw = hexToRgba(bgHex);
  if (!fg || !bgRaw) return null;
  const bgComposited = compositeOverRgb(bgRaw, pageBg);
  const fgComposited = compositeOverRgb(fg, bgComposited);
  return contrastRatio(fgComposited, bgComposited);
}

/** WCAG AA requirement for the given usage: normal text needs 4.5:1, large text / non-text UI (icons, borders) needs 3:1. */
export function requiredRatio(usage) {
  return usage === 'large-text' || usage === 'non-text' ? 3 : 4.5;
}
