// Scoped-down version of the "Getting started" page from christinevall/ds-base-ui
// (https://christinevall.github.io/ds-base-ui/?path=/docs/getting-started--docs) —
// format only (intro + stat row + key links), not content: most of that reference
// (Base UI, Style Dictionary, branching model) doesn't apply here. Per explicit
// scope: show how many components exist, how many are checked against Figma, and
// link out to the Figma library and the code — GitHub link is a "coming soon"
// placeholder since the public sandbox repo isn't the official home yet (see
// CLAUDE.md's Key Resources table).

// The four Figma libraries, per CLAUDE.md's "Key Resources" / "canonical library
// keys" tables — kept in that same order (Bell → Jalapeño → Habanero → Ghost).
const FIGMA_LIBRARIES = [
  {
    name: '🌶️ Bell',
    description: 'Foundations — colour, typography, spacing, radius, shadow, blur tokens.',
    href: 'https://www.figma.com/design/DNFMgdaw9WVdMl3vh6FGCa/',
  },
  {
    name: '🌶️🌶️ Jalapeño',
    description: 'Icons & assets.',
    href: 'https://www.figma.com/design/c6BuAXsvA7AxrRV8MuZg13/',
  },
  {
    name: '🌶️🌶️🌶️ Habanero',
    description: 'Web components — what this Storybook is built from.',
    href: 'https://www.figma.com/design/ASQlBKQihYPIRGnZEgGQWg/%F0%9F%8C%B6%EF%B8%8F%F0%9F%8C%B6%EF%B8%8F%F0%9F%8C%B6%EF%B8%8F-Pepper-DS-ii-Web--Habanero---Components',
  },
  {
    name: '🌶️🌶️🌶️🌶️ Ghost',
    description: 'Native UI — iOS/Android app components.',
    href: 'https://www.figma.com/design/cZNVSuWernKQ6liA6D98mi/',
  },
];

// Claude Design System artifact for Pepper DS v2 — org-shared, title confirmed
// live as "🚧 🌶️ Pepper DS v2 [PRODUCT]" (still marked WIP by its own title).
// A separate, Claude-native build alongside Figma and this Storybook, not yet
// cross-checked against either — see note under the link cards below.
const CLAUDE_DESIGN_URL = 'https://claude.ai/artifact/82tm3mbqWxtUyLnV93rX32?sk=xEDSuPINawinbcSSinBgHQ';

function Stat({ value, label }) {
  return (
    <div>
      <div style={{ font: 'var(--pepper-typography-heading-h3)', color: 'var(--pepper-color-fg-text-primary)' }}>
        {value}
      </div>
      <div style={{ font: 'var(--pepper-typography-body-sm)', color: 'var(--pepper-color-fg-text-secondary)' }}>
        {label}
      </div>
    </div>
  );
}

function LinkCard({ href, title, description, comingSoon }) {
  const content = (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ font: 'var(--pepper-typography-label-md)', color: 'var(--pepper-color-fg-text-primary)' }}>
          {title}
        </span>
        {comingSoon && (
          <span
            style={{
              font: 'var(--pepper-typography-label-xs)',
              color: 'var(--pepper-color-fg-text-tertiary)',
              background: 'var(--pepper-color-bg-surface-secondary)',
              borderRadius: 4,
              padding: '2px 6px',
            }}
          >
            Coming soon
          </span>
        )}
      </div>
      <div style={{ font: 'var(--pepper-typography-body-sm)', color: 'var(--pepper-color-fg-text-secondary)', marginTop: 4 }}>
        {description}
      </div>
    </>
  );

  const cardStyle = {
    display: 'block',
    flex: '1 1 240px',
    padding: 16,
    border: '1px solid var(--pepper-color-fg-stroke-subtle)',
    borderRadius: 8,
    textDecoration: 'none',
  };

  if (comingSoon) {
    return <div style={{ ...cardStyle, opacity: 0.7 }}>{content}</div>;
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" style={cardStyle}>
      {content}
    </a>
  );
}

function GettingStartedShowcase() {
  return (
    <div>
      <h3 style={{ font: 'var(--pepper-typography-heading-h3)', margin: '0 0 8px' }}>
        Pepper Design System{' '}
        <span style={{ font: 'var(--pepper-typography-body-md)', color: 'var(--pepper-color-fg-text-tertiary)' }}>
          v2
        </span>
      </h3>
      <p
        style={{
          font: 'var(--pepper-typography-body-md)',
          margin: '0 0 32px',
          color: 'var(--pepper-color-fg-text-secondary)',
        }}
      >
        Pepperstone's design system — tokens, components and documentation kept in step with the
        Figma library. This Storybook is the pilot: a small, growing set of components built on
        real Pepper DS tokens, checked by hand against Figma as they're added.
      </p>

      <div style={{ display: 'flex', gap: 48, marginBottom: 32 }}>
        <Stat value="1" label="component in Storybook" />
        <Stat value="1 of 1" label="checked against Figma — 1 item flagged" />
      </div>
      <p
        style={{
          font: 'var(--pepper-typography-body-sm)',
          margin: '0 0 32px',
          color: 'var(--pepper-color-fg-text-tertiary)',
        }}
      >
        See <a href="?path=/story/sync-status--overview" style={{ color: 'var(--pepper-color-fg-text-brand-default)' }}>Sync Status</a> for what's been checked and what's still open.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        {FIGMA_LIBRARIES.map((lib) => (
          <LinkCard key={lib.name} href={lib.href} title={lib.name} description={lib.description} />
        ))}
        <LinkCard
          title="Code on GitHub"
          description="Public repo while the official Pepperstone-org home gets sorted out."
          comingSoon
        />
        <LinkCard
          href={CLAUDE_DESIGN_URL}
          title="Claude Design"
          description="Pepper DS v2 — the Claude-native build (tokens, components, brand book). Still in progress."
        />
      </div>
      <p
        style={{
          font: 'var(--pepper-typography-body-sm)',
          margin: '16px 0 0',
          color: 'var(--pepper-color-fg-text-tertiary)',
        }}
      >
        Claude Design isn't cross-checked against Figma or this Storybook yet — that's a
        follow-up, not done here.
      </p>
    </div>
  );
}

export default {
  title: 'Getting Started',
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
};

export const Overview = {
  render: () => <GettingStartedShowcase />,
};
