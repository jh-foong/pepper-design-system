import { useMemo, useState } from 'react';
import { listTokens, groupByFirstSegment, resolvedValue, resolvedValueForBreakpoint } from '../../utils/tokens';
import { ColorRamp } from '../../components/ColorRampUI';
import { tokenContrastRatio, requiredRatio, hexToRgba } from '../../utils/color';

// Content colours tested against every Surface/Overlay token — the two most
// common things that actually sit on a surface (body text and icons), each
// at all three emphasis levels, per the user's own spec (2026-12-17).
const CONTENT_CHECKS = [
  { key: 'text-primary', label: 'Text / Primary', token: '--pepper-color-fg-text-primary', usage: 'normal-text' },
  { key: 'text-secondary', label: 'Text / Secondary', token: '--pepper-color-fg-text-secondary', usage: 'normal-text' },
  { key: 'text-tertiary', label: 'Text / Tertiary', token: '--pepper-color-fg-text-tertiary', usage: 'normal-text' },
  { key: 'icon-primary', label: 'Icon / Primary', token: '--pepper-color-fg-icon-primary', usage: 'non-text' },
  { key: 'icon-secondary', label: 'Icon / Secondary', token: '--pepper-color-fg-icon-secondary', usage: 'non-text' },
  { key: 'icon-tertiary', label: 'Icon / Tertiary', token: '--pepper-color-fg-icon-tertiary', usage: 'non-text' },
];

/** Pass/Fail badge — styled after Habanero's Tag/Bold component (node 9289:4667 fail, 9289:4668 pass), sized to Tag's own "2xs / dense UI, data tables" guidance since that's exactly this use case. */
function ContrastBadge({ ratio, usage }) {
  if (ratio == null) return null;
  const pass = ratio >= requiredRatio(usage);
  return (
    <span
      style={{
        font: 'var(--pepper-typography-label-2xs)',
        display: 'inline-flex',
        alignItems: 'center',
        height: 20,
        padding: '0 8px',
        borderRadius: 'var(--pepper-border-radius-full)',
        background: pass ? 'var(--pepper-color-bg-surface-positive)' : 'var(--pepper-color-bg-surface-negative)',
        color: 'var(--pepper-color-static-text-inverse-primary)',
        whiteSpace: 'nowrap',
      }}
    >
      {pass ? 'Pass' : 'Fail'} {ratio.toFixed(1)}:1
    </span>
  );
}

/** One content-colour's live contrast check against a resolved (possibly translucent) background hex. */
function ContrastCheckRow({ check, bgHex, pageBg, theme }) {
  const fgHex = theme === 'dark' ? resolvedValueForBreakpoint(check.token, 'dark') : resolvedValue(check.token);
  const ratio = useMemo(() => tokenContrastRatio(fgHex, bgHex, pageBg), [fgHex, bgHex, pageBg]);
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '4px 0' }}>
      <span style={{ font: 'var(--pepper-typography-body-sm)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: fgHex || 'transparent',
            border: '1px solid var(--pepper-color-fg-stroke-subtle)',
            flexShrink: 0,
          }}
        />
        {check.label}
      </span>
      <ContrastBadge ratio={ratio} usage={check.usage} />
    </div>
  );
}

/**
 * A rough in-context preview of the surface — sample heading + body text and
 * an icon, in the real Text/Icon Primary & Secondary tokens, so this reads
 * like roughly what a real card looks like rather than a flat colour swatch.
 * The icon glyph itself is a plain placeholder (no icon library is wired
 * into Storybook yet — that's a separate, upcoming piece of work), only its
 * colour comes from a real token.
 */
function SurfaceMockup({ token, label, theme }) {
  const resolve = (name) => (theme === 'dark' ? resolvedValueForBreakpoint(name, 'dark') : resolvedValue(name));
  const textPrimary = resolve('--pepper-color-fg-text-primary');
  const textSecondary = resolve('--pepper-color-fg-text-secondary');
  const iconPrimary = resolve('--pepper-color-fg-icon-primary');

  return (
    <div style={{ background: `var(${token.name})`, padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="8" cy="8" r="6" stroke={iconPrimary || '#000'} strokeWidth="1.5" />
          <path d="M8 5v3.5l2 2" stroke={iconPrimary || '#000'} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ font: 'var(--pepper-typography-label-sm)', color: textPrimary || '#000' }}>{label}</span>
      </div>
      <div style={{ font: 'var(--pepper-typography-body-sm)', color: textSecondary || '#000' }}>
        Sample body text on this surface.
      </div>
    </div>
  );
}

/**
 * PILOT — live preview + full contrast breakdown for one Surface/Overlay
 * token, built against just the "accent" Surface group for now so the
 * density (6 checks x every token in a group) can be reviewed before
 * deciding whether to scale this to every group + Overlay.
 */
function ContrastAuditCard({ token, label, theme, pageBg }) {
  return (
    <div
      style={{
        border: '1px solid var(--pepper-color-fg-stroke-subtle)',
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 16,
      }}
    >
      <SurfaceMockup token={token} label={label} theme={theme} />
      <div style={{ padding: '8px 16px' }}>
        {CONTENT_CHECKS.map((check) => (
          <ContrastCheckRow key={check.key} check={check} bgHex={token.value} pageBg={pageBg} theme={theme} />
        ))}
      </div>
    </div>
  );
}

// Category copy taken verbatim from the Bell "Semantic Colours & Opacities"
// board (node 40001204:1646) — checked against Figma's live bound variables
// first. Only Light and Dark modes are covered here (Dark: Neutral is a
// separate variant, out of scope for this pass).
const CATEGORIES = [
  {
    key: 'surface',
    label: 'Surface',
    description:
      'Surface tokens for the background colour of containers, cards, modals and page layouts. This set covers base, brand, status and accent variants, along with their hover states.',
    note:
      "Primary and Elevated both resolve to #FFFFFF. The difference is in elevation, not colour — Elevated is for floating elements like cards, modals and bottom sheets, and should be paired with a shadow (e.g. shadow/lg), since the fill alone won't separate it from Primary. Secondary and Sunken both resolve to #F5F5F5: Secondary describes a raised area, a component sitting on the canvas; Sunken describes a canvas that is recessed. In practice, Sunken is usually the base layer itself, with an Elevated card floating on top (shadow included) to create that sense of depth — an app home screen, for example.",
    sections: [{ prefix: '--pepper-color-bg-surface-' }],
  },
  {
    key: 'overlay',
    label: 'Overlay',
    description:
      'An overlay is a temporary transparent layer that covers page content, shifting focus to a new content element.',
    sections: [{ prefix: '--pepper-color-bg-overlay-' }],
  },
  {
    key: 'text',
    label: 'Text',
    description:
      'The colour of text and labels across the interface, from primary content down to disabled and placeholder states. This set covers primary, secondary, tertiary and disabled variants, so every level of emphasis has a clear, consistent home.',
    sections: [{ prefix: '--pepper-color-fg-text-' }],
  },
  {
    key: 'icon',
    label: 'Icon',
    description:
      'Icon colours across the interface, from primary content down to disabled and placeholder states. This set covers primary, secondary, tertiary and disabled variants, so every level of emphasis has a clear, consistent home.',
    sections: [{ prefix: '--pepper-color-fg-icon-' }],
  },
  {
    key: 'stroke',
    label: 'Stroke',
    description:
      'Border and outline colours used across the interface, from structural dividers to interactive and status states. This set covers neutral, brand, status and accent-tonal variants, so every level of emphasis on an edge has a clear, consistent home.',
    sections: [{ prefix: '--pepper-color-fg-stroke-' }],
  },
  {
    key: 'static',
    label: 'Static',
    description:
      'Theme-agnostic colour tokens that stay fixed regardless of light or dark mode. This collection covers text, icon, stroke, surface and effect colours for contexts where a value must render identically no matter what theme the app is in.',
    note: "These values are identical in both Light and Dark — the toggle above won't change anything here, which is the point.",
    sections: [{ prefix: '--pepper-color-static-' }],
  },
  {
    key: 'state-effects',
    label: 'State & Effects',
    // Figma's own board reuses the Overlay board's description text for this
    // section verbatim ("An overlay is a temporary transparent layer…"),
    // which doesn't actually describe what's here — looks like a copy-paste
    // leftover in the source file rather than real documentation, so it's
    // skipped in favour of a plain structural note instead of reproducing
    // copy that would mislead. Worth fixing on the Figma board itself.
    description:
      "Utility tokens that don't fit the Surface/Text/Icon/Stroke categories above: trading buy/sell component colours, gradient stops, and the low-level state-overlay opacities used to build hover/press states.",
    sections: [
      { prefix: '--pepper-color-component-', label: 'Component (trading buy/sell, input)' },
      { prefix: '--pepper-color-fg-effects-gradient-', label: 'Gradient stops' },
      { prefix: '--pepper-state-overlay-', label: 'State overlay opacities' },
    ],
  },
];

function labelForGroup(token, group, stripPrefix) {
  const rest = token.name.slice(stripPrefix.length);
  return rest.length > group.length ? rest.slice(group.length + 1) : group;
}

// Habanero "Filter Buttons" component (node 9336:5302) — same pattern used
// on the Typography page for its category switcher.
function FilterButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        font: 'var(--pepper-typography-label-sm)',
        height: 40,
        padding: '0 16px',
        display: 'inline-flex',
        alignItems: 'center',
        borderRadius: 999,
        border: active ? 'none' : '1px solid var(--pepper-color-fg-stroke-subtle)',
        background: active ? 'var(--pepper-color-bg-surface-brand-primary)' : 'var(--pepper-color-bg-surface-primary)',
        color: active ? 'var(--pepper-color-static-text-inverse-primary)' : 'var(--pepper-color-fg-text-primary)',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}

// Habanero "Tab" component (node 9171:6561) — same underline-tab pattern
// used for Typography's breakpoint switcher, here toggling Light/Dark.
function ThemeTabs({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--pepper-color-fg-stroke-subtle)' }}>
      {['light', 'dark'].map((mode) => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            style={{
              font: 'var(--pepper-typography-label-sm)',
              textTransform: 'capitalize',
              padding: '8px 2px',
              marginBottom: -1,
              border: 'none',
              borderBottom: active ? '2px solid var(--pepper-color-fg-stroke-brand-default)' : '2px solid transparent',
              background: 'transparent',
              cursor: 'pointer',
              color: active ? 'var(--pepper-color-fg-text-brand-default)' : 'var(--pepper-color-fg-text-secondary)',
            }}
          >
            {mode}
          </button>
        );
      })}
    </div>
  );
}

function GoodToKnow({ children }) {
  return (
    <div
      style={{
        marginBottom: 24,
        padding: 16,
        background: 'var(--pepper-color-bg-surface-accent-tonal-subtle)',
        borderRadius: 8,
        font: 'var(--pepper-typography-body-sm)',
        color: 'var(--pepper-color-fg-text-secondary)',
      }}
    >
      <strong style={{ color: 'var(--pepper-color-fg-text-primary)' }}>Good to know: </strong>
      {children}
    </div>
  );
}

/** One prefix's tokens, grouped by their first dash segment (the closest thing a semantic name has to a "family"), re-resolved for the active theme. */
function TokenGroups({ prefix, theme }) {
  const baseTokens = useMemo(() => listTokens(prefix), [prefix]);
  const themedTokens = useMemo(
    () =>
      baseTokens.map((t) => ({
        ...t,
        value: theme === 'dark' ? resolvedValueForBreakpoint(t.name, 'dark') : t.value,
      })),
    [baseTokens, theme],
  );
  const groups = useMemo(() => groupByFirstSegment(themedTokens, prefix), [themedTokens, prefix]);
  const groupKeys = useMemo(() => [...groups.keys()].sort(), [groups]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24, marginBottom: 32 }}>
      {groupKeys.map((g) => {
        const sorted = [...groups.get(g)].sort((a, b) => a.name.localeCompare(b.name));
        return (
          <ColorRamp key={g} title={g.split('-').join(' / ')} tokens={sorted} labelFor={(t) => labelForGroup(t, g, prefix)} />
        );
      })}
    </div>
  );
}

/**
 * Live contrast audit for every token under `prefix`, grouped by family (same
 * grouping as TokenGroups), each token checked against Text and Icon at all
 * three emphasis levels. Used for Surface and Overlay.
 */
function ContrastAudit({ prefix, theme, heading, description }) {
  const baseTokens = useMemo(() => listTokens(prefix), [prefix]);
  const themedTokens = useMemo(
    () =>
      baseTokens.map((t) => ({
        ...t,
        value: theme === 'dark' ? resolvedValueForBreakpoint(t.name, 'dark') : t.value,
      })),
    [baseTokens, theme],
  );
  const groups = useMemo(() => groupByFirstSegment(themedTokens, prefix), [themedTokens, prefix]);
  const groupKeys = useMemo(() => [...groups.keys()].sort(), [groups]);
  const pageBg = useMemo(() => {
    const hex = theme === 'dark' ? resolvedValueForBreakpoint('--pepper-color-bg-surface-primary', 'dark') : resolvedValue('--pepper-color-bg-surface-primary');
    return hexToRgba(hex) ?? { r: 255, g: 255, b: 255, a: 1 };
  }, [theme]);

  return (
    <div style={{ marginTop: 32 }}>
      <h4 style={{ font: 'var(--pepper-typography-label-lg)', margin: '0 0 4px' }}>{heading}</h4>
      <p style={{ font: 'var(--pepper-typography-body-sm)', color: 'var(--pepper-color-fg-text-secondary)', margin: '0 0 20px' }}>
        {description}
      </p>
      {groupKeys.map((g) => {
        const sorted = [...groups.get(g)].sort((a, b) => a.name.localeCompare(b.name));
        return (
          <div key={g} style={{ marginBottom: 24 }}>
            <h5 style={{ font: 'var(--pepper-typography-label-md)', margin: '0 0 12px', textTransform: 'capitalize' }}>
              {g.split('-').join(' / ')}
            </h5>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {sorted.map((t) => (
                <ContrastAuditCard key={t.name} token={t} label={labelForGroup(t, g, prefix)} theme={theme} pageBg={pageBg} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CategoryShowcase({ category, theme }) {
  return (
    <div data-theme={theme === 'dark' ? 'dark' : undefined}>
      <p style={{ font: 'var(--pepper-typography-body-md)', margin: '0 0 16px' }}>{category.description}</p>
      {category.note && <GoodToKnow>{category.note}</GoodToKnow>}
      {category.sections.map((section) => (
        <div key={section.prefix}>
          {section.label && (
            <h4 style={{ font: 'var(--pepper-typography-label-lg)', margin: '0 0 12px' }}>{section.label}</h4>
          )}
          <TokenGroups prefix={section.prefix} theme={theme} />
        </div>
      ))}
      {category.key === 'surface' && (
        <ContrastAudit
          prefix="--pepper-color-bg-surface-"
          theme={theme}
          heading="Live contrast audit"
          description="Every Surface token checked against Text and Icon at all three emphasis levels."
        />
      )}
      {category.key === 'overlay' && (
        <ContrastAudit
          prefix="--pepper-color-bg-overlay-"
          theme={theme}
          heading="Live contrast audit"
          description="Every Overlay token checked against Text and Icon at all three emphasis levels, composited over the primary surface — an overlay is translucent, so what actually ends up underneath it changes the result."
        />
      )}
    </div>
  );
}

function SemanticShowcase() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].key);
  const [theme, setTheme] = useState('light');
  const category = CATEGORIES.find((c) => c.key === activeCategory);

  return (
    <div>
      <h3 style={{ font: 'var(--pepper-typography-heading-h3)', margin: '0 0 8px' }}>Semantic Colours</h3>
      <p style={{ font: 'var(--pepper-typography-body-md)', margin: '0 0 24px' }}>
        Semantic tokens carry UI meaning and reference the primitives shown on the Color / Primitives
        page. Use these in product — never the raw <code>pepper-core-color-*</code> scale directly.
        Only Light and Dark modes are shown here (Dark: Neutral is a separate variant).
      </p>

      <div style={{ marginBottom: 24 }}>
        <ThemeTabs value={theme} onChange={setTheme} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
        {CATEGORIES.map((c) => (
          <FilterButton key={c.key} label={c.label} active={c.key === activeCategory} onClick={() => setActiveCategory(c.key)} />
        ))}
      </div>

      <CategoryShowcase category={category} theme={theme} />
    </div>
  );
}

export default {
  title: 'Foundations/Color',
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
};

export const Semantic = {
  render: () => <SemanticShowcase />,
};
