import { useMemo, useState } from 'react';
import { listTokens, resolvedValue } from '../../utils/tokens';
import { CopyLabel, CopyIcon } from '../../components/ColorRampUI';

const CODE_FONT = "'SF Mono', 'Roboto Mono', ui-monospace, monospace";
const DEFAULT_SAMPLE = 'ABC123';

// Real-world sample copy per style, taken directly from the Bell "Typography"
// spec board's own preview rows (node 40000617:2476) — e.g. H1's preview
// literally reads "Hero Headline", Display/xl reads "$1,245,890.00". Used
// whenever the Controls panel's "Preview text" override is left blank.
const EXAMPLES = {
  heading: {
    h1: 'Hero Headline',
    h2: 'Section Title',
    h3: 'Feature Group Header',
    h4: 'Card Title',
    h5: 'Panel Title',
    h6: 'Inline Section Divider',
  },
  display: {
    xl: '$1,245,890.00',
    lg: '$84,520.75',
    md: '2,847.50 USD',
    sm: '98.72%',
  },
  body: {
    lg: 'This is a lead paragraph introducing a feature or section. It provides context and sets expectations for the content that follows.',
    md: 'Standard body copy used throughout the interface for descriptions, explanations, and general content. This is the default reading size for Desktop.',
    sm: 'Secondary text that provides additional context. Default reading size for Mobile and Tablet breakpoints.',
    xs: 'Caption text — Jan 15, 2025 at 3:42 PM',
    '2xs': 'Fine print or compact metadata',
  },
  label: {
    lg: 'Navigation Item',
    md: 'Button Text',
    sm: 'Tag Label',
    xs: 'Status',
    '2xs': 'OVERLINE',
  },
  legal: {
    md: 'By continuing, you agree to our Terms of Service and Privacy Policy. Your data will be processed in accordance with applicable regulations.',
    xs: 'Copyright 2025 Pepper DS. All rights reserved.',
  },
};

// Matches the section order on the Bell "Typography" spec board (node
// 40000617:2476). Heading and Display scale across Desktop/Tablet/Mobile —
// confirmed against Figma's bound Tablet/Mobile-mode variables, not
// inferred. Body/Label/Legal don't resize: the board is explicit that
// Body/md and Body/sm "stay the same size on every screen".
const CATEGORIES = [
  { key: 'heading', label: 'Heading', responsive: true },
  { key: 'display', label: 'Display', responsive: true },
  { key: 'body', label: 'Body', responsive: false },
  { key: 'label', label: 'Label', responsive: false },
  { key: 'legal', label: 'Legal', responsive: false },
];

const HEADING_ORDER = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const SIZE_ORDER = ['xl', 'lg', 'md', 'sm', 'xs', '2xs'];

function stepSortValue(category, step) {
  const order = category === 'heading' ? HEADING_ORDER : SIZE_ORDER;
  const idx = order.indexOf(step);
  return idx === -1 ? order.length : idx;
}

/** --pepper-typography-<category>-<step>[-tablet|-mobile] -> parts. */
function parseTypographyName(name) {
  const rest = name.replace('--pepper-typography-', '');
  const bpMatch = rest.match(/-(tablet|mobile)$/);
  const breakpoint = bpMatch ? bpMatch[1] : 'desktop';
  const base = bpMatch ? rest.slice(0, rest.length - bpMatch[0].length) : rest;
  const [category, ...stepParts] = base.split('-');
  return { category, step: stepParts.join('-'), breakpoint };
}

// Decoration variants (confirmed real on Figma's Bell "Typography" board —
// dedicated "Underline Variants" / "Dashed Variants" sections, not
// incidental) — only exist for Body/Label/Legal, never Heading/Display, and
// never combined with a Tablet/Mobile breakpoint.
const VARIANT_SUFFIXES = ['underlined', 'dashed'];

function stripVariantSuffix(name) {
  for (const variant of VARIANT_SUFFIXES) {
    if (name.endsWith(`-${variant}`)) {
      return { base: name.slice(0, -(variant.length + 1)), variant };
    }
  }
  return { base: name, variant: null };
}

/**
 * Groups every --pepper-typography-* token into one entry per (category,
 * step), keyed by breakpoint — plus a separate flat list of Underline/Dashed
 * variant tokens, which don't have breakpoints of their own.
 */
function buildTypeStyles(tokens) {
  const entries = new Map();
  const variantEntries = [];
  for (const token of tokens) {
    const { base, variant } = stripVariantSuffix(token.name);
    if (variant) {
      const { category, step } = parseTypographyName(base);
      variantEntries.push({ category, step, variant, tokenName: token.name });
      continue;
    }
    const { category, step, breakpoint } = parseTypographyName(token.name);
    const key = `${category}-${step}`;
    if (!entries.has(key)) entries.set(key, { category, step, tokens: {} });
    entries.get(key).tokens[breakpoint] = token.name;
  }
  const styles = [...entries.values()].sort(
    (a, b) =>
      CATEGORIES.findIndex((c) => c.key === a.category) - CATEGORIES.findIndex((c) => c.key === b.category) ||
      stepSortValue(a.category, a.step) - stepSortValue(b.category, b.step),
  );
  variantEntries.sort(
    (a, b) => stepSortValue(a.category, a.step) - stepSortValue(b.category, b.step) || a.variant.localeCompare(b.variant),
  );
  return { styles, variantEntries };
}

// WCAG 1.4.4 (Resize Text) expects font sizes in relative units so they scale
// with a user's browser zoom/font-size setting. Our tokens are authored in px
// (Figma is px-native), so this is computed for display only — the CSS stays
// px/var(--pepper-typography-*); it just saves devs hand-writing CSS against
// these tokens from doing their own px÷16 conversion.
const ROOT_FONT_SIZE_PX = 16;

function pxToRem(px) {
  const value = parseFloat(px);
  if (Number.isNaN(value)) return null;
  return `${+(value / ROOT_FONT_SIZE_PX).toFixed(3)}rem`;
}

/** Resolved `font` shorthand ("700 96px/100px "Manrope"") -> its parts. */
function parseFontShorthand(value) {
  const match = value.match(/^(\d+)\s+([\d.]+)px\/([\d.]+)px\s+"?([^"]+)"?$/);
  if (!match) return null;
  const [, weight, size, lineHeight, family] = match;
  return { weight, size: `${size}px`, lineHeight: `${lineHeight}px`, family };
}

// Habanero "Filter Buttons" component, Style=Bold (Brand), Size=md (40px)
// (node 9336:5302): selected = brand-blue fill + inverse text; unselected =
// white fill + subtle border. Fully rounded (corner-radius/button-md = 999).
// Height is set explicitly rather than via padding — line-height/font-metric
// rounding meant 10px vertical padding rendered at 42px, not the true 40px.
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

// Habanero "Tab" component (node 9171:6561): plain underline tabs on a
// shared subtle divider — selected tab gets brand-blue text and a blue
// underline, unselected tabs sit in secondary grey text.
function BreakpointTabs({ value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--pepper-color-fg-stroke-subtle)' }}>
      {['desktop', 'tablet', 'mobile'].map((bp) => {
        const active = value === bp;
        return (
          <button
            key={bp}
            type="button"
            onClick={() => onChange(bp)}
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
            {bp}
          </button>
        );
      })}
    </div>
  );
}

// The `font` shorthand can't carry text-decoration, so the Underline/Dashed
// tokens resolve to the exact same value as their base style — confirmed via
// getComputedStyle (--pepper-typography-body-lg-underlined is just
// "400 18px/28px \"Manrope\"", same as body-lg). Figma's own preview rows spell
// the dashed one out as "Dashed underline", i.e. underline + dashed style, not
// a different line — so that's applied here explicitly, not from the token.
const VARIANT_DECORATION = {
  underlined: 'underline',
  dashed: 'underline dashed',
};

function TypeRow({ tokenName, label, category, step, variant, sampleTextOverride }) {
  const value = resolvedValue(tokenName);
  const spec = parseFontShorthand(value);
  const sampleText = sampleTextOverride || EXAMPLES[category]?.[step] || DEFAULT_SAMPLE;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 2fr) minmax(220px, 1fr)',
        gap: 24,
        alignItems: 'center',
        padding: '20px 0',
        borderBottom: '1px solid #eee',
      }}
    >
      <div
        style={{
          font: `var(${tokenName})`,
          textDecoration: variant ? VARIANT_DECORATION[variant] : undefined,
          overflowWrap: 'break-word',
        }}
      >
        {sampleText}
      </div>
      <div style={{ fontFamily: CODE_FONT, fontSize: 12, lineHeight: 1.7 }}>
        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, fontFamily: 'inherit' }}>{label}</div>
        {spec && (
          <>
            <div>
              size: {spec.size} <span style={{ opacity: 0.6 }}>({pxToRem(spec.size)})</span>
            </div>
            <div>line-height: {spec.lineHeight}</div>
            <div>weight: {spec.weight}</div>
          </>
        )}
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <CopyLabel text="Token" value={tokenName} />
          <CopyIcon color="#0a0a0a" />
        </div>
      </div>
    </div>
  );
}

function TypographyShowcase({ sampleTextOverride }) {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].key);
  const [breakpoint, setBreakpoint] = useState('desktop');

  const tokens = useMemo(() => listTokens('--pepper-typography-'), []);
  const { styles, variantEntries } = useMemo(() => buildTypeStyles(tokens), [tokens]);

  const category = CATEGORIES.find((c) => c.key === activeCategory);
  const rows = styles.filter((s) => s.category === activeCategory);
  const variantRows = variantEntries.filter((v) => v.category === activeCategory);

  return (
    <div>
      <h3 style={{ font: 'var(--pepper-typography-heading-h3)', margin: '0 0 8px' }}>Typography</h3>
      <p style={{ font: 'var(--pepper-typography-body-md)', margin: '0 0 24px' }}>
        Composite type styles — each one bundles weight, size, line-height and family into a single{' '}
        <code>font</code> shorthand. Heading and Display scale down at Tablet and Mobile; Body, Label and
        Legal stay the same size at every breakpoint. Each row previews real sample copy from the Bell
        spec board — use the "Preview text" control below to override it for every row at once.
      </p>

      <div style={{ marginBottom: 24 }}>
        <BreakpointTabs value={breakpoint} onChange={setBreakpoint} />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
        {CATEGORIES.map((c) => (
          <FilterButton
            key={c.key}
            label={c.label}
            active={c.key === activeCategory}
            onClick={() => setActiveCategory(c.key)}
          />
        ))}
      </div>

      {rows.map((meta) => (
        <TypeRow
          key={`${meta.category}-${meta.step}`}
          tokenName={(category.responsive && meta.tokens[breakpoint]) || meta.tokens.desktop}
          label={meta.step.toUpperCase()}
          category={meta.category}
          step={meta.step}
          sampleTextOverride={sampleTextOverride}
        />
      ))}

      {variantRows.length > 0 && (
        <>
          <h4 style={{ font: 'var(--pepper-typography-heading-h5)', margin: '32px 0 8px' }}>
            Underline &amp; dashed variants
          </h4>
          <p
            style={{
              font: 'var(--pepper-typography-body-sm)',
              margin: '0 0 16px',
              color: 'var(--pepper-color-fg-text-secondary)',
            }}
          >
            Decoration variants documented on the Bell spec board — not every size has one in Figma,
            so some steps below are missing on purpose. The underline/dashed itself isn't carried by
            the token (the <code>font</code> shorthand can't hold text-decoration), so it's applied
            here to match Figma's preview rows.
          </p>
          {variantRows.map((v) => (
            <TypeRow
              key={`${v.category}-${v.step}-${v.variant}`}
              tokenName={v.tokenName}
              label={`${v.step.toUpperCase()} · ${v.variant}`}
              category={v.category}
              step={v.step}
              variant={v.variant}
              sampleTextOverride={sampleTextOverride}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default {
  title: 'Foundations/Typography',
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
  argTypes: {
    previewText: {
      control: 'text',
      name: 'Preview text',
      description: 'Override the example text shown for every row. Leave blank to use each style\'s own real-world sample from the Bell spec board.',
    },
  },
  args: {
    previewText: '',
  },
};

export const Showcase = {
  render: (args) => <TypographyShowcase sampleTextOverride={args.previewText} />,
};
