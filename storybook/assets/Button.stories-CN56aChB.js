import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,y as n}from"./iframe-DgiYS1Ap.js";function r({size:e}){return(0,a.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,style:{animation:`pepper-button-spin 0.7s linear infinite`,flexShrink:0},children:[(0,a.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`,stroke:`currentColor`,strokeOpacity:`0.25`,strokeWidth:`3`}),(0,a.jsx)(`path`,{d:`M21 12a9 9 0 0 0-9-9`,stroke:`currentColor`,strokeWidth:`3`,strokeLinecap:`round`})]})}var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{i=n(),a=t(),o={xs:{height:24,paddingX:`var(--pepper-space-inset-xs)`,paddingY:`var(--pepper-space-inset-3xs)`,gap:`var(--pepper-space-gap-3xs)`,font:`var(--pepper-typography-label-2xs)`,icon:16},sm:{height:32,paddingX:`var(--pepper-space-inset-sm)`,paddingY:`var(--pepper-space-inset-xs)`,gap:`var(--pepper-space-gap-3xs)`,font:`var(--pepper-typography-label-xs)`,icon:16},md:{height:40,paddingX:`var(--pepper-space-inset-md)`,paddingY:`var(--pepper-space-inset-sm)`,gap:`var(--pepper-space-gap-xs)`,font:`var(--pepper-typography-label-sm)`,icon:16},lg:{height:48,paddingX:`var(--pepper-space-inset-xl)`,paddingY:`var(--pepper-space-inset-sm)`,gap:`var(--pepper-space-gap-xs)`,font:`var(--pepper-typography-label-sm)`,icon:20},xl:{height:56,paddingX:`var(--pepper-space-inset-xl)`,paddingY:`var(--pepper-space-inset-md)`,gap:`var(--pepper-space-gap-xs)`,font:`var(--pepper-typography-label-md)`,icon:20}},s={xs:`var(--pepper-border-radius-sm)`,sm:`var(--pepper-border-radius-sm)`,md:`var(--pepper-border-radius-md)`,lg:`var(--pepper-border-radius-md)`,xl:`var(--pepper-border-radius-md)`},c={brand:{background:`var(--pepper-color-bg-surface-brand-primary)`,backgroundHover:`var(--pepper-color-bg-surface-brand-primary-hover)`,text:`var(--pepper-color-static-text-inverse-primary)`},"brand-secondary":{background:`var(--pepper-color-bg-surface-brand-secondary)`,backgroundHover:`var(--pepper-color-bg-surface-brand-secondary-hover)`,text:`var(--pepper-color-fg-text-primary)`,focusRing:`var(--pepper-shadow-focus-rings-inverse)`},"brand-crypto":{background:`var(--pepper-color-bg-surface-brand-crypto)`,backgroundHover:`var(--pepper-color-bg-surface-brand-crypto-hover)`,text:`var(--pepper-color-static-text-inverse-primary)`},tonal:{background:`var(--pepper-color-bg-surface-accent-tonal-subtle)`,backgroundHover:`var(--pepper-color-bg-surface-accent-tonal-subtle-hover)`,text:`var(--pepper-color-fg-text-primary)`},outline:{background:`transparent`,backgroundHover:`var(--pepper-color-bg-overlay-state-hover-neutral-subtle)`,text:`var(--pepper-color-fg-text-primary)`,border:`var(--pepper-color-fg-stroke-strong)`},"outline-brand":{background:`transparent`,backgroundHover:`var(--pepper-color-bg-overlay-state-hover-default)`,text:`var(--pepper-color-fg-text-brand-default)`,border:`var(--pepper-color-fg-stroke-brand-default)`},ghost:{background:`transparent`,backgroundHover:`var(--pepper-color-bg-overlay-state-hover-neutral-subtle)`,text:`var(--pepper-color-fg-text-primary)`},positive:{background:`var(--pepper-color-bg-surface-positive)`,backgroundHover:`var(--pepper-color-bg-surface-positive-hover)`,text:`var(--pepper-color-static-text-inverse-primary)`},negative:{background:`var(--pepper-color-bg-surface-negative)`,backgroundHover:`var(--pepper-color-bg-surface-negative-hover)`,text:`var(--pepper-color-static-text-inverse-primary)`}},l=Object.keys(c),u=Object.keys(o),d=(0,i.forwardRef)(function({children:e,style:t=`brand`,size:n=`md`,shape:l=`pill`,iconLeft:u=null,iconRight:d=null,disabled:f=!1,loading:p=!1,type:m=`button`,className:h,onPointerDown:g,..._},v){let y=c[t]??c.brand,b=o[n]??o.md,x=f||p,S=l===`square`?s[n]:`var(--pepper-border-radius-full)`,[C,w]=(0,i.useState)([]);return(0,a.jsxs)(`button`,{ref:v,type:m,disabled:x,"aria-busy":p||void 0,"data-pepper-button":!0,className:h,onPointerDown:e=>{if(!x){let t=e.currentTarget.getBoundingClientRect(),n=Math.max(t.width,t.height)*2,r=Date.now()+Math.random();w(i=>[...i,{id:r,diameter:n,x:e.clientX-t.left-n/2,y:e.clientY-t.top-n/2}]),setTimeout(()=>w(e=>e.filter(e=>e.id!==r)),500)}g?.(e)},style:{"--pepper-button-bg":y.background,"--pepper-button-bg-hover":y.backgroundHover,"--pepper-button-text":y.text,"--pepper-button-focus-ring":y.focusRing??`var(--pepper-shadow-focus-rings-default)`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:b.gap,height:b.height,minWidth:b.height*2,padding:`${b.paddingY} ${b.paddingX}`,borderRadius:S,border:`var(--pepper-border-width-stroke-xs) solid ${y.border??`transparent`}`,font:b.font,whiteSpace:`nowrap`,cursor:x?`not-allowed`:`pointer`,boxSizing:`border-box`},..._,children:[(0,a.jsx)(`span`,{className:`pepper-button-ripple-clip`,style:{borderRadius:S},children:C.map(e=>(0,a.jsx)(`span`,{className:`pepper-button-ripple-dot`,style:{width:e.diameter,height:e.diameter,left:e.x,top:e.y}},e.id))}),p?(0,a.jsx)(r,{size:b.icon}):u&&(0,a.jsx)(`span`,{style:{width:b.icon,height:b.icon,display:`inline-flex`,flexShrink:0},children:u}),e,!p&&d&&(0,a.jsx)(`span`,{style:{width:b.icon,height:b.icon,display:`inline-flex`,flexShrink:0},children:d})]})}),d.__docgenInfo={description:``,methods:[],displayName:`Button`,props:{style:{defaultValue:{value:`'brand'`,computed:!1},required:!1},size:{defaultValue:{value:`'md'`,computed:!1},required:!1},shape:{defaultValue:{value:`'pill'`,computed:!1},required:!1},iconLeft:{defaultValue:{value:`null`,computed:!1},required:!1},iconRight:{defaultValue:{value:`null`,computed:!1},required:!1},disabled:{defaultValue:{value:`false`,computed:!1},required:!1},loading:{defaultValue:{value:`false`,computed:!1},required:!1},type:{defaultValue:{value:`'button'`,computed:!1},required:!1}}}})))()}function p(){return(0,h.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,children:(0,h.jsx)(`path`,{d:`M10 4v12M4 10h12`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`})})}function m({label:e}){return(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-sm)`},children:e}),(0,h.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:12},children:[(0,h.jsx)(d,{style:`brand`,children:`Brand`}),(0,h.jsx)(d,{style:`outline`,children:`Outline`}),(0,h.jsx)(d,{style:`ghost`,children:`Ghost`}),(0,h.jsx)(d,{style:`negative`,children:`Negative`})]})]})}var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{f(),h=t(),g={brand:`Brand`,"brand-secondary":`Brand: Secondary`,"brand-crypto":`Brand: Crypto`,tonal:`Tonal`,outline:`Outline`,"outline-brand":`Outline: Brand`,ghost:`Empty (Ghost)`,positive:`Positive`,negative:`Negative`},_={title:`Components/Button`,component:d,tags:[`ai-generated`,`autodocs`],parameters:{layout:`padded`},argTypes:{style:{control:`select`,options:l,description:`Visual style. Brand = primary action, one per screen. See the usage notes below each example for the rest.`},size:{control:`radio`,options:u,description:`xs = dense UI, sm = compact toolbar actions, md = default for web, lg = default for mobile / primary CTA, xl = marketing/hero only (never inside product UI).`},shape:{control:`radio`,options:[`pill`,`square`],description:`Default (pill) for marketing/consumer UI; Square for trading dashboards and data-dense, enterprise UI. Match the shape of everything else on the same surface — don't mix.`},children:{control:`text`,name:`Label`},disabled:{control:`boolean`},loading:{control:`boolean`},iconLeft:{table:{disable:!0}},iconRight:{table:{disable:!0}}},args:{style:`brand`,size:`md`,shape:`pill`,children:`Button`,disabled:!1,loading:!1}},v={render:e=>(0,h.jsx)(d,{...e})},y={args:{children:`Add to watchlist`},render:e=>(0,h.jsx)(d,{...e,iconLeft:(0,h.jsx)(p,{}),children:e.children})},b={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`p`,{style:{font:`var(--pepper-typography-body-md)`,margin:`0 0 24px`},children:[`All 9 styles at md (40px), pill shape. `,(0,h.jsx)(`strong`,{children:`Brand`}),` is the primary action — use once per screen. `,(0,h.jsx)(`strong`,{children:`Positive`}),` / `,(0,h.jsx)(`strong`,{children:`Negative`}),` are for trading contexts (buy/sell) and destructive actions — pair them together, don't use for low-stakes actions.`]}),(0,h.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:l.map(e=>(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8},children:[(0,h.jsx)(d,{style:e,children:g[e]}),(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-xs)`,color:`var(--pepper-color-fg-text-secondary)`},children:g[e]})]},e))})]})},x={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`p`,{style:{font:`var(--pepper-typography-body-md)`,margin:`0 0 24px`},children:[`All 5 sizes, Brand style, pill shape. Match size to platform: `,(0,h.jsx)(`strong`,{children:`md`}),` default for web,`,` `,(0,h.jsx)(`strong`,{children:`lg`}),` default for mobile / primary CTA, `,(0,h.jsx)(`strong`,{children:`xl`}),` marketing/hero only — never inside product UI, `,(0,h.jsx)(`strong`,{children:`xs`}),` for dense UI (data tables, sidebars, filter bars).`]}),(0,h.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:16},children:u.map(e=>(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8},children:[(0,h.jsx)(d,{size:e,children:`Button`}),(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-xs)`,color:`var(--pepper-color-fg-text-secondary)`},children:e})]},e))})]})},S={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:{font:`var(--pepper-typography-body-md)`,margin:`0 0 24px`},children:`Shape is set once per surface, not per button — pill for marketing/consumer/general UI, square for trading dashboards and data-dense, enterprise UI. Square's radius scales with size: 8px for md/lg/xl, 4px for xs/sm.`}),(0,h.jsx)(`div`,{style:{display:`flex`,gap:32},children:[`pill`,`square`].map(e=>(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-sm)`,textTransform:`capitalize`},children:e}),(0,h.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12},children:u.map(t=>(0,h.jsx)(d,{shape:e,size:t,children:t},t))})]},e))})]})},C={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:{font:`var(--pepper-typography-body-md)`,margin:`0 0 24px`},children:`Hover and Focused aren't shown here since they're purely interaction-driven (try tabbing to or hovering the Playground button above) — per the component's own Figma spec, state is never set manually. Disabled and Loading are genuine props since they're app-driven, not pointer-driven.`}),(0,h.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16},children:[(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8},children:[(0,h.jsx)(d,{children:`Default`}),(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-xs)`,color:`var(--pepper-color-fg-text-secondary)`},children:`Default`})]}),(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8},children:[(0,h.jsx)(d,{disabled:!0,children:`Disabled`}),(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-xs)`,color:`var(--pepper-color-fg-text-secondary)`},children:`Disabled`})]}),(0,h.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:8},children:[(0,h.jsx)(d,{loading:!0,children:`Loading`}),(0,h.jsx)(`span`,{style:{font:`var(--pepper-typography-label-xs)`,color:`var(--pepper-color-fg-text-secondary)`},children:`Loading`})]})]})]})},w=`
  .pepper-button-demo-before [data-pepper-button] {
    transition: background 0.1s ease;
  }
  .pepper-button-demo-before [data-pepper-button]:active:not(:disabled) {
    background: var(--pepper-button-bg);
  }
  .pepper-button-demo-before .pepper-button-ripple-clip {
    display: none;
  }
`,T={parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`style`,{children:w}),(0,h.jsxs)(`p`,{style:{font:`var(--pepper-typography-body-md)`,margin:`0 0 24px`},children:[`Hover, then press and hold each button to compare. `,(0,h.jsx)(`strong`,{children:`v1`}),` had no feedback beyond hover — pressing (especially via keyboard or touch, away from a hover state) looked no different from idle. `,(0,h.jsx)(`strong`,{children:`v2`}),` (2026-12-15) reuses the existing hover colour for the press itself plus a ripple from the pointer-down point, so a press always visibly registers. Toggle your OS "Reduce motion" setting to see the fallback (static inset outline, no ripple).`]}),(0,h.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:48},children:[(0,h.jsx)(`div`,{className:`pepper-button-demo-before`,children:(0,h.jsx)(m,{label:`Before v1 (no pressed feedback)`})}),(0,h.jsx)(m,{label:`After v2 (ripple effect applied)`})]})]})},E=[`Playground`,`WithIcons`,`AllStyles`,`AllSizes`,`Shape`,`States`,`PressFeedback`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Button {...args} />
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Add to watchlist'
  },
  render: args => <Button {...args} iconLeft={<PlusIcon />}>
      {args.children}
    </Button>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>
      <p style={{
      font: 'var(--pepper-typography-body-md)',
      margin: '0 0 24px'
    }}>
        All 9 styles at md (40px), pill shape. <strong>Brand</strong> is the primary action — use once per
        screen. <strong>Positive</strong> / <strong>Negative</strong> are for trading contexts (buy/sell) and
        destructive actions — pair them together, don't use for low-stakes actions.
      </p>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 16
    }}>
        {BUTTON_STYLES.map(style => <div key={style} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
            <Button style={style}>{STYLE_LABELS[style]}</Button>
            <span style={{
          font: 'var(--pepper-typography-label-xs)',
          color: 'var(--pepper-color-fg-text-secondary)'
        }}>
              {STYLE_LABELS[style]}
            </span>
          </div>)}
      </div>
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>
      <p style={{
      font: 'var(--pepper-typography-body-md)',
      margin: '0 0 24px'
    }}>
        All 5 sizes, Brand style, pill shape. Match size to platform: <strong>md</strong> default for web,{' '}
        <strong>lg</strong> default for mobile / primary CTA, <strong>xl</strong> marketing/hero only — never
        inside product UI, <strong>xs</strong> for dense UI (data tables, sidebars, filter bars).
      </p>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 16
    }}>
        {BUTTON_SIZES.map(size => <div key={size} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
            <Button size={size}>Button</Button>
            <span style={{
          font: 'var(--pepper-typography-label-xs)',
          color: 'var(--pepper-color-fg-text-secondary)'
        }}>
              {size}
            </span>
          </div>)}
      </div>
    </div>
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>
      <p style={{
      font: 'var(--pepper-typography-body-md)',
      margin: '0 0 24px'
    }}>
        Shape is set once per surface, not per button — pill for marketing/consumer/general UI, square for
        trading dashboards and data-dense, enterprise UI. Square's radius scales with size: 8px for md/lg/xl,
        4px for xs/sm.
      </p>
      <div style={{
      display: 'flex',
      gap: 32
    }}>
        {['pill', 'square'].map(shape => <div key={shape} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}>
            <span style={{
          font: 'var(--pepper-typography-label-sm)',
          textTransform: 'capitalize'
        }}>{shape}</span>
            <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}>
              {BUTTON_SIZES.map(size => <Button key={size} shape={shape} size={size}>
                  {size}
                </Button>)}
            </div>
          </div>)}
      </div>
    </div>
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>
      <p style={{
      font: 'var(--pepper-typography-body-md)',
      margin: '0 0 24px'
    }}>
        Hover and Focused aren't shown here since they're purely interaction-driven (try tabbing to or
        hovering the Playground button above) — per the component's own Figma spec, state is never set
        manually. Disabled and Loading are genuine props since they're app-driven, not pointer-driven.
      </p>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 16
    }}>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
          <Button>Default</Button>
          <span style={{
          font: 'var(--pepper-typography-label-xs)',
          color: 'var(--pepper-color-fg-text-secondary)'
        }}>
            Default
          </span>
        </div>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
          <Button disabled>Disabled</Button>
          <span style={{
          font: 'var(--pepper-typography-label-xs)',
          color: 'var(--pepper-color-fg-text-secondary)'
        }}>
            Disabled
          </span>
        </div>
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8
      }}>
          <Button loading>Loading</Button>
          <span style={{
          font: 'var(--pepper-typography-label-xs)',
          color: 'var(--pepper-color-fg-text-secondary)'
        }}>
            Loading
          </span>
        </div>
      </div>
    </div>
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div>
      <style>{BEFORE_DEMO_CSS}</style>
      <p style={{
      font: 'var(--pepper-typography-body-md)',
      margin: '0 0 24px'
    }}>
        Hover, then press and hold each button to compare. <strong>v1</strong> had no feedback beyond
        hover — pressing (especially via keyboard or touch, away from a hover state) looked no different
        from idle. <strong>v2</strong> (2026-12-15) reuses the existing hover colour for the press itself
        plus a ripple from the pointer-down point, so a press always visibly registers. Toggle your OS
        "Reduce motion" setting to see the fallback (static inset outline, no ripple).
      </p>
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 48
    }}>
        <div className="pepper-button-demo-before">
          <PressFeedbackRow label="Before v1 (no pressed feedback)" />
        </div>
        <PressFeedbackRow label="After v2 (ripple effect applied)" />
      </div>
    </div>
}`,...T.parameters?.docs?.source}}}})))()}D();export{x as AllSizes,b as AllStyles,v as Playground,T as PressFeedback,S as Shape,C as States,y as WithIcons,E as __namedExportsOrder,_ as default};