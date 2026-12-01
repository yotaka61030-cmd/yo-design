# contracts/

The machine-readable API of every component. Open this folder when you need a component's exact props, states, anatomy or tokens,
or when you edit a component's code or CSS.

Each component has one folder, `<id>/`, with two files:

- `<id>.contract.json`: the component contract (schema: [contract.schema.json](contract.schema.json)). Written by hand
- `<id>.tokens.contract.json`: the token contract (schema: [token-contract.schema.json](token-contract.schema.json)). **Generated** from the CSS by `npm run contracts:tokens`. Never edit it by hand

[figma-build-state.json](figma-build-state.json) tracks which components are already built in Figma and which are next.

## How to read a component contract
- `id` (`ds.<id>`), `name` (the code name), `status` (`draft`, `beta`, `stable`, `deprecated`)
- `semantics`: the HTML element and ARIA role it renders
- `props`: every prop. `type` is `boolean`, `text`, `number`, `event`, `node` or `{ enum: [...] }`. `default` is the default value
  - `bindings.code.prop`: the real prop name in React. It can differ from `name` (for example `disabled` → `isDisabled`, `loading` → `isPending`, React Aria naming)
  - `bindings.code.dataAttribute`: the `data-*` attribute the CSS reads for that prop
  - `bindings.figma`: the Figma component property and values. `null` means the prop has no Figma property
- `states`: runtime states (hover, pressed, focus-visible …). Each one MUST be checked before handoff
- `anatomy`: each part with the tokens it reads, per variant and per state. `{button.{variant}.background.default}` means the token for the current variant
- `a11y`: `minHitArea` in px, `contrast` level, `keyboard` interactions, `requires` (for example `iconOnly` requires `aria-label`)
- `anchors`: where it lives in code (`importPath`, `export`, `primitive`), Figma (`nodeId`, null while not built yet) and Storybook (`id`)

## How to read a token contract
- `tokens`: every component token the CSS reads, with `value` (what it aliases), `css` (the variable), `origin` (`figma` or `extended`) and `usedBy` (selectors)
- `directSemantic` / `directPrimitive`: tokens the CSS reads without a component token in between. `directPrimitive` should be empty; anything listed there is a token gap
- `issues`: problems the generator found

## Rules
- MUST use only props and enum values that are in the contract
- MUST use `bindings.code.prop` as the prop name in code, not the contract `name`, when they differ
- MUST check every state in `states` in Light and Dark before handoff
- MUST meet the `a11y` block: `minHitArea`, keyboard support, and every item in `requires`
- MUST NOT edit a `*.tokens.contract.json` file by hand. Change the CSS, then run `npm run contracts:tokens`
- IF you change a component's props, CSS or source THEN MUST update its `*.contract.json`, run `npm run contracts:tokens`, then `npm run contracts:check` (0 errors)
- MUST ask a person before changing a contract's `status`, removing a prop, or renaming a prop or value
- IF you add a component THEN it needs a contract pair here, an entry in `COMPONENTS` in `scripts/build-token-contracts.mjs`, a usage spec in `../components/`, and a line in `../index.md`
