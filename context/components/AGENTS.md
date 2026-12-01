# components/

Open this folder when deciding whether and how to use a component.
Each `<id>.dsds.yaml` here holds the **usage rules**. The **API** (props, states, anatomy, tokens) is in the contract its `specs` points to, `../contracts/<id>/<id>.contract.json`.

1. Check [../design-system.dsds.yaml](../design-system.dsds.yaml) for which components exist and their status
2. Open only the spec of the component you use, such as [button.dsds.yaml](button.dsds.yaml)
3. Open its contract for the exact props and values
4. To write a new spec, copy [_template.dsds.yaml](_template.dsds.yaml)

The Icon spec is in [../icons/icon.dsds.yaml](../icons/icon.dsds.yaml).

## How to read a spec file (DSDS format)
- `description`: what it is and why it exists
- `metadata.status`: draft, beta, stable or deprecated (definitions in the registry)
- `metadata.aliases`: Figma names that differ from the code name
- `sections` with `kind: guidelines`: rules. Each has a `level` (must to must-not) and a `statement`
  - `framing: when-to-use` says whether to use it at all
  - no framing means how to use it
  - `for: agent` marks rules written for AI, including the React prop names that differ from the contract names
- `sections` with `kind: steps`, `for: agent`: what to check before handing off
- `alternatives`: what to use instead
- `refs`: links to the source (`rel: source`) and Storybook stories (`rel: demo`)
- `specs`: links to the component contract and token contract

## Rules
- MUST use components whose `status` is `draft`, `beta` or `stable`. Say in your summary when you used a `beta` one
- MUST follow every rule at its `level`, both `for: all` and `for: agent`
- MUST NOT use an entry or value whose `status` is `deprecated`. Use the one in `replacedBy`
- IF an item has `refs` with `rel: same-as` THEN MUST open and read the rule it links to
- IF a spec and its contract disagree on props or values THEN the contract wins. Say so in your summary so a person can fix the spec
- IF you write a new spec THEN add a `refs` line in `../design-system.dsds.yaml` and a row in `../index.md`, then run `npm run check:docs`
