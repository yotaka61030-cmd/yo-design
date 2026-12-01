# Yo Design Rules: naming, tokens and new components

Open this file before you **create or rename** a token, a component, a prop, a CSS class or a contract.
Every rule here is taken from how the system is already built. Where the code isn't consistent yet, the rule says
which form new work uses, and the **Known exceptions** list names the old ones. Don't copy an exception.
Rules marked ★ are new decisions the code doesn't show yet. Follow them from now on.

MUST, SHOULD and MAY follow RFC 2119, as in `../AGENTS.md`.

---

## 1. One name, four spellings

A token or component has the same name everywhere. Only the separator changes.

| Where | Separator | Token example | Component example |
| --- | --- | --- | --- |
| Figma | `/` | `button/primary/background/hover` | component set `Button`, property `Variant` = `Primary` |
| CSS | `-` with `--` | `--button-primary-background-hover` | class `.yo-button` |
| Contracts and `.dsds.yaml` | `.` | `button.primary.background.hover` | contract `ds.button`, spec id `button` |
| React | camelCase / PascalCase | (not used in TSX) | `<Button variant="primary">` |

- MUST keep these four in sync. A name that differs in one place is a bug
- Multi-word segments stay together with `-`: `padding-x`, `line-height`, `letter-spacing`, `focus-ring`, `icon-size`, `on-solid`, `list-item`. Never split them into extra levels (`padding.x` is wrong)
- All names are lowercase in CSS, Figma variables and contracts. Figma property values are Title Case (`Primary`, `Small`)

---

## 2. Tokens

### 2.1 Three layers, one direction

```
01 · Primitives  →  02 · Semantic  →  03 · Component
primitives.css      semantic.css       components.css (+ component-tokens.extended.css)
raw values          meaning, Light/Dark  one component's parts
```

- A semantic token MUST alias a primitive. A component token MUST alias a semantic token
- MUST NOT skip a layer. A component token never points at a primitive, and component CSS never reads a semantic token directly
- MUST NOT put a raw value (`#…`, `12px`) in any layer above primitives
- Only color tokens change between Light and Dark. Spacing, radius, type and elevation are shared by both themes

### 2.2 Primitive names: `<category>.<scale>.<step>`

| Category | Pattern | Steps |
| --- | --- | --- |
| Color | `color.<palette>.<step>` | palettes `brand`, `neutral`, `success`, `warning`, `danger`, `info`; steps 0, 50, 100 … 900, 950 |
| Color utility | `color.<name>` | `transparent`, `shadow`, `overlay` |
| Spacing | `spacing.<px>` | 0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 |
| Radius | `radius.<px>` | 0, 2, 4, 6, 8, 12, 16, 24, `full` |
| Type | `type.<property>.<value>` | `family.sans`, `size.<px>`, `weight.<400-700>`, `line-height.<…>`, `letter-spacing.normal / tight` |
| Elevation | `elevation.<0-5>.<x\|y\|blur\|spread>` | |

- Steps are the value itself (px) or the palette step. MUST NOT name a primitive by meaning (`spacing.small` is wrong here)

### 2.3 Semantic names: `<category>.<role>.<variant>.<state>`

Name by **what it's for**, never by what it looks like (`color.foreground.muted`, not `color.gray`).

| Group | Pattern | Values in use |
| --- | --- | --- |
| Background | `color.background.<role>` | `canvas`, `surface`, `raised`, `subtle`, `inverse` |
| Foreground | `color.foreground.<role>` | `primary`, `secondary`, `muted`, `disabled`, `inverse`, `brand` |
| Border | `color.border.<role>` | `subtle`, `default`, `strong`, `focus` |
| Action | `color.action.<kind>.<state>` | kinds `primary`, `secondary`, `disabled`, `link`; states `default`, `hover`, `pressed`, plus `foreground` (`background` / `foreground` for disabled) |
| Status | `color.status.<status>.<role>` | statuses `success`, `warning`, `danger`, `info`; roles `surface`, `foreground`, `border`, `solid`, `on-solid` |
| Other color | `color.focus.ring`, `color.overlay.scrim`, `color.selection.background / foreground` | |
| Spacing | `spacing.<role>.<size>` | `inline`, `stack` (`tight`, `default`, `relaxed`); `inset` (`xs`–`xl`); `section` (`sm`, `md`, `lg`); `control.padding-x / padding-y` (`sm`, `md`, `lg`) |
| Radius | `radius.<part>` | `none`, `control`, `card`, `dialog`, `popover`, `badge`, `pill` |
| Type | `type.<style>.<size>` + `.<property>` | `display`, `heading.h1`–`h4`, `body.large / default / small`, `label.default / small`, `caption`, `button` |
| Elevation | `elevation.<level>` + `.<x\|y\|blur\|spread>` | `none`, `subtle`, `card`, `dropdown`, `dialog`, `toast`; color `elevation.color` |
| Icon size | `icon.size.<size>` | `small`, `default`, `large`, `hero` |

Shared vocabulary. MUST reuse these words; don't invent synonyms:

- **States:** `default`, `hover`, `pressed`, `disabled`, plus `focus` for borders. Not `active`, `rest` or `normal`
- **Sizes:** `sm`, `md`, `lg` (and `xs`, `xl` for inset). Spelled-out sizes (`small`, `large`) only where they already exist: body/label type and icon size
- **Emphasis:** `tight`, `default`, `relaxed` for spacing; `subtle`, `default`, `strong` for borders
- **Composites:** `type.<style>` and `elevation.<level>` without a property are shorthands. In CSS use `font: var(--type-body-default)` and `box-shadow: var(--elevation-card)`. Each part also exists on its own (`--type-body-default-size`)

### 2.4 Component token names: `<component>.<variant|size|part>.<property>.<state>`

This is the `naming.pattern` in every token contract.

| Segment | Meaning | Examples |
| --- | --- | --- |
| `<component>` | The token prefix of the component (see 3.1) | `button`, `input`, `card`, `badge` |
| `<variant\|size\|part>` | Optional. A variant value, a size value, or a named part | `primary`, `sm`, `title`, `label`, `elevation` |
| `<property>` | What it styles, named like the CSS property | `background`, `foreground`, `border`, `radius`, `gap`, `padding`, `padding-x`, `padding-y`, `icon-size`, `focus-ring` |
| `<state>` | Optional, last | `default`, `hover`, `pressed`, `focus`, `error` |

Examples from the system: `button.primary.background.hover`, `button.sm.padding-x`, `button.radius`, `input.border.error`,
`card.title.type.size`, `badge.success.foreground`, `dialog.elevation.blur`.

- Use `foreground` for text and icon color, never `text` or `color`
- Use `background`, not `bg` or `fill`
- Type on a part is `<component>.<part>.type.<family|size|line-height|weight|style|letter-spacing>`; type on the component itself drops the part (`button.type.size`)
- Elevation on a component is `<component>.elevation.<x|y|blur|spread|color>`
- A state that applies to every variant is its own segment before the property: `button.disabled.background`, `input.disabled.foreground`

### 2.5 Where a new token goes

| The token … | Goes in | Who |
| --- | --- | --- |
| is a raw value | Figma `01 · Primitives` → `tokens/primitives.css` | ask a person |
| has a new meaning | Figma `02 · Semantic` (Light and Dark) → `tokens/semantic.css` | ask a person |
| is a component token that exists in Figma | Figma `03 · Component` → `tokens/components.css` | ask a person |
| is a component token Figma doesn't have yet | `src/styles/component-tokens.extended.css` | propose, then add |

- `tokens/*.css` mirror Figma. MUST change the Figma variable first, then re-export. MUST NOT hand-edit them
- Extended tokens MUST alias semantic tokens only, under the `:root, [data-theme]` block, grouped under a `/* <component>: <why> */` comment. When Figma gets the variable, move it to `components.css`
- Component tokens are declared on `:root, [data-theme]` so they re-resolve when a theme is set on a subtree. Semantic tokens use `:root, [data-theme="light"]` and `[data-theme="dark"]` plus the `prefers-color-scheme` block. Keep this structure
- ★ A new semantic color MUST have a Light and a Dark value, and pass contrast (4.5:1 text, 3:1 large text and UI) on the backgrounds it's meant for, in both themes
- IF a token has a rule that's easy to get wrong THEN add an entry to `tokens/tokens.dsds.yaml` with when-to-use and `alternatives`

### 2.6 Checklist after adding or changing a token
1. `npm run contracts:tokens`: regenerates every token contract from the CSS
2. `npm run contracts:check`: 0 errors
3. `npm run lint:tokens -- <files you touched>`: 0 findings
4. Check the component's **Tokens** story in Storybook, in Light and Dark

---

## 3. Components

### 3.1 Names

| Thing | Rule | Example |
| --- | --- | --- |
| Component | PascalCase, a noun, the name Figma uses | `Button`, `TextField`, `RadioGroup` |
| Sub-components | `<Name><Part>`, exported next to the parent | `CardHeader`, `CardTitle`, `MenuItem`, `MenuTrigger`, `DialogTrigger` |
| Folder and files | `src/components/<Name>/<Name>.tsx`, `<Name>.css` | `src/components/Badge/Badge.tsx` |
| Props type | `<Name>Props`; enum unions `<Name>Variant`, `<Name>Size` | `ButtonProps`, `ButtonVariant` |
| CSS block class | `yo-<kebab-name>` | `.yo-button`, `.yo-section-heading` |
| CSS part class | `yo-<kebab-name>__<part>` (BEM element) | `.yo-button__content`, `.yo-button__spinner` |
| CSS private variable | `--_<name>`, scoped to the block, never read outside it | `--_bg`, `--_px` |
| Token prefix | the component's kebab name; shared prefixes only for shared parts | `button`, `badge`; `input` (shared by TextField and Select), `control`, `popover`, `list-item` |
| Contract id | `ds.<id>`, where `<id>` is the name lowercased with no dashes | `ds.button`, `ds.textfield`, `ds.radiogroup` |
| Contract folder and files | `context/contracts/<id>/<id>.contract.json` and `<id>.tokens.contract.json` | `context/contracts/textfield/` |
| DSDS spec | `context/components/<id>.dsds.yaml`, `id: <id>` | `components/textfield.dsds.yaml` |
| Storybook title | `<Category>/<Name>` | `Actions/Button`, `Forms/TextField` |
| Storybook id | from the title, kebab-case | `actions-button`, `layout-display-avatar` |

★ Storybook categories: `Foundations`, `Actions`, `Forms`, `Layout & Display`, `Overlays`, `Motion & 3D`, `Templates`, `Flows`, `Stress test`. MUST pick one of these; ask before adding a category.

### 3.2 Props

- MUST extend the React Aria props of the primitive (`interface ButtonProps extends RACButtonProps`) and keep React Aria's names: `isDisabled`, `isPending`, `isSelected`, `isInvalid`, `isRequired`, `isReadOnly`, `isOpen`, `onPress`, `onChange`, `onSelectionChange`
- Our own props:
  - `variant` for visual style, `size` for density (`sm`, `md`, `lg`, default `md`), `orientation` for direction
  - Booleans are adjectives without `is` (`iconOnly`, `fullWidth`, `flat`, `inverse`, `solid`, `reverse`), so they read apart from React Aria state props
  - Field text props: `label`, `description`, `errorMessage`, `placeholder`
- Every prop MUST have a one-line JSDoc comment, with `@default` when there is one
- Enum props MUST be string unions declared in the file (`type ButtonSize = "sm" | "md" | "lg"`). `contracts:check` compares them with the contract
- The contract `name` is the plain concept (`disabled`, `loading`); `bindings.code.prop` is the React name (`isDisabled`, `isPending`). Both MUST be filled in

### 3.3 Implementation pattern

Follow `Button` as the reference:

```tsx
import { Button as RACButton, type ButtonProps as RACButtonProps } from "react-aria-components";
import { withBase } from "../utils/cx";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary";
export interface ButtonProps extends RACButtonProps {
  /** Visual style. @default "primary" */
  variant?: ButtonVariant;
}

/** Button — built on React Aria `Button`. */
export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return <RACButton {...props} data-variant={variant} className={withBase("yo-button", className)} />;
}
```

- MUST build on a React Aria Components primitive when one exists. Keyboard, focus and ARIA come from it; don't rewrite them
- MUST merge classes with `withBase("yo-<name>", className)` (it handles React Aria's function `className`)
- Variants and options reach CSS as `data-*` attributes, named after the prop in kebab-case: `data-variant`, `data-size`, `data-icon-only`, `data-full-width`. Boolean attributes are set only when true (`iconOnly || undefined`)
- MUST style states with React Aria's attributes: `[data-hovered]`, `[data-pressed]`, `[data-focus-visible]`, `[data-disabled]`, `[data-selected]`, `[data-invalid]`, `[data-pending]`, and `[data-entering]` / `[data-exiting]` for overlays. MUST NOT use `:hover`, `:focus` or extra state classes on React Aria components (plain components such as Marquee may use `:hover`)
- CSS reads only the component's own tokens. Set per-variant values on `--_` private variables in `[data-variant="…"]` blocks, then use the private variables once in the base rule
- Focus ring: `outline: 2px solid var(--<component>-focus-ring); outline-offset: 2px;` on `[data-focus-visible]`
- Motion: short `ease` transitions on color, border, opacity and transform (80–120ms for controls, up to 250ms for fades); the global `prefers-reduced-motion` rule in `src/styles/index.css` covers CSS. JavaScript or WebGL motion MUST check `prefers-reduced-motion` itself
- Text MUST wrap without overflow: `min-width: 0` and `overflow-wrap: break-word` on flex children that hold text
- MUST NOT import another component's CSS; compose the component instead

### 3.4 Before you build: propose first

A new component needs a person's OK. The proposal says:
1. The name, and why no existing component or variant fits (check `context/design-system.dsds.yaml`)
2. The React Aria primitive it builds on
3. Props, variants, sizes and states
4. The tokens it needs, and which already exist
5. The Storybook category

### 3.5 Files a new component needs

Do them in this order. The component isn't done until every box is ticked.

- [ ] `src/components/<Name>/<Name>.tsx`: the component (3.3)
- [ ] `src/components/<Name>/<Name>.css`: styles that read component tokens only
- [ ] Component tokens in `src/styles/component-tokens.extended.css` (or `tokens/components.css` if they come from Figma) (2.5)
- [ ] Export from `src/components/index.ts`: the component, its sub-components and `type <Name>Props` (plus `<Name>Variant`, `<Name>Size`)
- [ ] `src/components/<Name>/<Name>.stories.tsx`: `title: "<Category>/<Name>"`, a docs description, `args`, `argTypes`, then stories `Playground`, one per variant group (`Variants`, `Sizes`, `States`), and `export const Tokens = tokensStory("--<prefix>-")`
- [ ] `src/components/<Name>/<Name>.stress.stories.tsx`: `title: "Stress test/<Name>"`, `decorators: [withStress]`, `tags: ["!autodocs"]`, data from `src/stories/stress/fixtures.ts` (use the `break-ui` skill)
- [ ] `context/contracts/<id>/<id>.contract.json`: written by hand, `status: "draft"`, `anchors.figma.nodeId: null` until it's built in Figma
- [ ] An entry in `COMPONENTS` in `scripts/build-token-contracts.mjs`, then `npm run contracts:tokens` to create `<id>.tokens.contract.json`
- [ ] `src/components/<Name>/<Name>.contract.mdx` and `<Name>.tokens.contract.mdx`: copy Button's, change the names and paths
- [ ] A preview in `src/stories/contracts/previews.tsx`, keyed by `<id>`
- [ ] A page in `src/docs/pages/<Category>.tsx` and a line in `src/docs/App.tsx`
- [ ] `context/components/<id>.dsds.yaml`: copy `_template.dsds.yaml`; usage rules only, with `specs` pointing at the contract pair
- [ ] A `refs` line in `context/design-system.dsds.yaml` and a row in `context/index.md`
- [ ] Add `<Name>` to `next` in `context/contracts/figma-build-state.json` if it isn't built in Figma yet

Then run the checks in section 5.

### 3.6 Changing an existing component
- Adding a variant or prop: update the union type, the CSS, the tokens, the contract (`props`, `bindings`, `anatomy`), the stories and the dsds spec together
- ★ MUST ask before removing or renaming a prop or value. Deprecate first: in the contract set the prop's description to say what replaces it, and in the dsds spec give the value `status: deprecated` with `replacedBy`
- ★ Bump the contract `version`: patch for docs, minor for a new prop or value, major for a removal or rename
- Status changes (`draft` → `beta` → `stable`) need a person's OK

---

## 4. Templates, patterns and features

- A page template lives in `src/templates/<Name>/` with `<Name>.tsx`, `<name-kebab>.css`, `index.ts`, `<Name>.stories.tsx` (`title: "Templates/<Name>"`) and `assets/`
- Template CSS classes use a short page prefix: `cp-` for CompanyProfile (`.cp-hero`, `.cp-card`). ★ A new template picks its own 2–3 letter prefix and MUST NOT reuse `yo-`
- Templates read semantic tokens only, and MUST NOT restyle components with their page classes; if a component needs another look, add a variant
- Each template has a pattern file in `context/patterns/<id>.dsds.yaml`
- Journeys for a feature go in `src/stories/journeys/<feature>.journeys.ts`, typed as `Journey[]`, shown with `JourneyMap` under `Flows/`. Step ids are a letter plus a number (`w1`), unhappy branches add `x` (`w3x`)

---

## 5. Checks before handoff

| Changed | Run | Must be |
| --- | --- | --- |
| Any TS or TSX | `npm run typecheck` | no errors |
| Any CSS or TSX | `npm run lint:tokens -- <files>` | 0 findings in the files you touched |
| Component CSS, source or tokens | `npm run contracts:tokens` then `npm run contracts:check` | 0 errors |
| A `.dsds.yaml` file | `npm run check:docs` | All DSDS files passed |
| Anything visual | Storybook: every state, Light and Dark, Accessibility panel | no new axe violations |

---

## Known exceptions (don't copy these)

These names break the rules above. They stay until someone renames them on purpose, with the contract, CSS and Figma together.

| Where | Today | Rule says |
| --- | --- | --- |
| CSS class | `.yo-scene3d`, `.yo-tilt`, `.yo-progress`, `.yo-journey` | `.yo-scene-3d`, `.yo-tilt-card`, `.yo-progress-bar`, `.yo-journey-map` |
| Token prefix | `progress` (ProgressBar), `input` (TextField) | kept: `input` is shared with Select; `progress` matches Figma |
| Docs page ids | `text-field`, `radio-group` | contract ids are `textfield`, `radiogroup`; docs ids are kebab-case. Both stay |
| DSDS ids of components without a contract | `section-heading`, `scene-3d`, `tilt-card` … (kebab-case) | when they get a contract, the contract id is `sectionheading` etc. and the dsds id changes with it. Ask first |
| Primitive tokens read directly | `--radius-full` (Avatar, Badge, Button, RadioGroup, Switch, Tabs), `--spacing-*` (Card, Dialog, Menu, Select, Tabs, GridFrame, Marquee, Preloader), `--type-weight-500` (Link, Menu, Select) | add a component token that aliases a semantic token |
| Extended token aliasing a primitive | `--button-danger-background-hover` / `-pressed` → `--color-danger-600` / `-900` | alias a semantic token; needs `color.status.danger.solid-hover / -pressed` in Figma |
| Breakpoints | 640, 760, 900, 960px in different files | no breakpoint tokens yet. NEEDS CLARIFICATION |
