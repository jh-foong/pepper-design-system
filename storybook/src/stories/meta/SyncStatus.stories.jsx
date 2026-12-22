// Structured to match the sync-status pattern from christinevall/ds-base-ui
// (https://christinevall.github.io/ds-base-ui/?path=/docs/sync-status--docs) —
// format only, not content. Every value below is sourced from this project's
// own Figma file (Habanero, ASQlBKQihYPIRGnZEgGQWg), hand-verified via the
// Figma MCP tools, not copied from the reference. Where something hasn't
// actually been checked yet, the cell is left blank rather than guessed —
// see "Known exclusions" below the table for why some aren't checked at all.
//
// Unlike the reference, this isn't computed from a code manifest + a Figma
// manifest snapshot on every build — there's no tooling for that here yet.
// Every cell is a person (via Claude + Figma MCP) actually checking, by hand,
// and is only as current as the date next to it.

const AGREE = '✓ agree';

const COLUMNS = [
  { key: 'figmaKey', label: 'Figma key' },
  { key: 'sameName', label: 'Same name' },
  { key: 'sameProps', label: 'Same property names' },
  { key: 'sameOptions', label: 'Same options' },
  { key: 'sameDefaults', label: 'Same defaults' },
  { key: 'codeFollowsRules', label: 'Code follows the rules' },
];

const ROWS = [
  {
    component: 'Button',
    lastChecked: '2026-12-15',
    cells: {
      figmaKey: null,
      sameName: AGREE,
      sameProps: AGREE,
      sameOptions: AGREE,
      sameDefaults: null,
      codeFollowsRules: AGREE,
    },
  },
];

function Cell({ value }) {
  if (!value) {
    return <span style={{ color: 'var(--pepper-color-fg-text-tertiary)' }}>—</span>;
  }
  return <span style={{ color: 'var(--pepper-color-fg-text-positive)' }}>{value}</span>;
}

function SyncStatusShowcase() {
  return (
    <div>
      <h3 style={{ font: 'var(--pepper-typography-heading-h3)', margin: '0 0 8px' }}>
        Sync status: code and Figma, side by side
      </h3>
      <p style={{ font: 'var(--pepper-typography-body-md)', margin: '0 0 16px', color: 'var(--pepper-color-fg-text-secondary)' }}>
        Every component here exists twice: once in Storybook, once in the Figma library. This page
        tracks whether the two still agree. <strong>Figma is the source (for now, until we have a
        more stable code base)</strong> — when they disagree, for now the code is updated to match
        Figma, never the other way round.
      </p>

      <div style={{ font: 'var(--pepper-typography-label-md)', color: 'var(--pepper-color-fg-text-primary)', marginBottom: 8 }}>
        1 of 1 components checked · 2 fields not yet tracked (see blanks below)
      </div>
      <p style={{ font: 'var(--pepper-typography-body-sm)', margin: '0 0 24px', color: 'var(--pepper-color-fg-text-tertiary)' }}>
        Figma side: checked by hand against the live file, not a snapshot. Last checked per row
        below — re-run the check whenever the component changes in either place.
      </p>

      <details style={{ marginBottom: 24 }}>
        <summary style={{ font: 'var(--pepper-typography-label-sm)', color: 'var(--pepper-color-fg-text-secondary)', cursor: 'pointer' }}>
          How to read it
        </summary>
        <div style={{ font: 'var(--pepper-typography-body-sm)', color: 'var(--pepper-color-fg-text-secondary)', marginTop: 12 }}>
          <p><strong>Figma key:</strong> not tracked in this project yet — blank for every row until we adopt one.</p>
          <p><strong>Same name:</strong> the Figma component is recognisably what the code calls it (e.g. Habanero's "Button / Standard Button" ↔ code's <code>Button</code>).</p>
          <p><strong>Same property names:</strong> every property mapped in Code Connect is a real prop in code.</p>
          <p><strong>Same options:</strong> every variant option in Figma is allowed in code (e.g. all 9 Style values, all 5 Size values).</p>
          <p><strong>Same defaults:</strong> whether the Figma component's default variant matches the code's default props — not yet checked for anything, so blank throughout.</p>
          <p><strong>Code follows the rules:</strong> the component's CSS uses real semantic tokens, never raw hex/px values.</p>
          <p style={{ marginTop: 12 }}>
            This table checks <em>structure</em> — same properties, same options — not whether every
            token's actual colour value is currently correct. That's a deeper, slower check; see the
            flagged item below for what it already caught.
          </p>
        </div>
      </details>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '0 12px 8px 0', font: 'var(--pepper-typography-label-sm)', color: 'var(--pepper-color-fg-text-tertiary)' }}>
                Component
              </th>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  style={{ textAlign: 'left', padding: '0 12px 8px', font: 'var(--pepper-typography-label-sm)', color: 'var(--pepper-color-fg-text-tertiary)' }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.component}>
                <td style={{ padding: '12px 12px 12px 0', verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                  <div style={{ font: 'var(--pepper-typography-label-md)', color: 'var(--pepper-color-fg-text-primary)' }}>
                    {row.component}
                  </div>
                  <div style={{ font: 'var(--pepper-typography-body-sm)', color: 'var(--pepper-color-fg-text-tertiary)' }}>
                    Checked {row.lastChecked}
                  </div>
                </td>
                {COLUMNS.map((col) => (
                  <td key={col.key} style={{ padding: '12px', verticalAlign: 'top', font: 'var(--pepper-typography-body-sm)' }}>
                    <Cell value={row.cells[col.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: 32,
          paddingTop: 24,
          borderTop: '1px solid var(--pepper-color-fg-stroke-subtle)',
          font: 'var(--pepper-typography-body-sm)',
          color: 'var(--pepper-color-fg-text-secondary)',
        }}
      >
        <p style={{ margin: '0 0 8px' }}>
          <strong style={{ color: 'var(--pepper-color-fg-text-primary)' }}>Known exclusions, by decision:</strong>{' '}
          State (Hover/Focused are CSS pseudo-states, not props; Disabled/Loading are real props but
          can't be mapped from one Figma property) · Shape (not exposed as a property on this Figma
          node — needs its real source node found).
        </p>
        <p style={{ margin: '0 0 8px' }}>
          <strong style={{ color: 'var(--pepper-color-fg-text-positive)' }}>Resolved, 2026-12-22:</strong>{' '}
          Outline: Brand's hover colour uses <code>overlay/state/hover/default</code>, which was stale
          in both Light (5% opacity, should be 10%) and Dark (10% opacity, should be 15% — and a
          different colour, white rather than brand blue) relative to Figma's live value. Fixed at the
          token level in <code>color.css</code> for both modes; this token isn't exported to any other
          platform format, so nothing else needed updating.
        </p>
        <p style={{ margin: 0 }}>
          Design tokens (Color, Typography, Spacing, etc.) aren't on this page yet — they go through
          a separate drift-check flow (see <code>docs/figma-claude-sync.md</code>).
        </p>
      </div>
    </div>
  );
}

export default {
  title: 'Sync Status',
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
};

export const Overview = {
  render: () => <SyncStatusShowcase />,
};
