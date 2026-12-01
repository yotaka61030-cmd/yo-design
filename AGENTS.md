# Yo Design System

This file holds the main design system rules for every AI tool (Claude, Codex, Cursor, Copilot).
The AI reads it at the start of every task, so it holds only what applies to every task. Everything else lives in `context/`.

The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY in every context file are to be interpreted as described in RFC 2119,
only when they appear in capitals. In YAML and JSON files these words sit in the `level` field.
If you don't follow a SHOULD or SHOULD NOT rule, say why in your task summary.

## What this project is
- Yo Design: a React design system built on React Aria Components, styled only with design tokens exported from Figma
- Code is React 19 + TypeScript, bundled with Vite. Docs run in Storybook 10 (with the a11y addon)
- The design source is the Figma file **Yo Design** (file key `oO80UEUMslWzD833Ak3YkW`)
- Light and Dark themes. Font: Poppins (400, 500, 600, 700)

## Where things live

| What | Where |
| --- | --- |
| AI context (start here) | `context/index.md` |
| Naming rules, and how to add a token or component | `context/RULES.md` |
| Registry of every component, with status | `context/design-system.dsds.yaml` |
| Component contracts (props, anatomy, tokens, Figma/code bindings) | `context/contracts/<id>/<id>.contract.json` |
| Token contracts (every token a component reads, generated from CSS) | `context/contracts/<id>/<id>.tokens.contract.json` |
| Usage rules per component (when to use, do / don't) | `context/components/<id>.dsds.yaml` |
| Token values: primitives → semantic → component | `tokens/primitives.css`, `tokens/semantic.css`, `tokens/components.css` |
| Component tokens not in Figma yet | `src/styles/component-tokens.extended.css` |
| Global CSS entry (loads all tokens) | `src/styles/index.css` |
| Components (source, CSS, stories, contract docs) | `src/components/<Name>/` |
| Public API (import from here only) | `src/components/index.ts` |
| Page templates | `src/templates/<Name>/` |
| Storybook stories (foundations, journeys, stress tests) | `src/stories/`, `src/components/<Name>/*.stories.tsx` |
| Docs site (Vite, port 5180) | `src/docs/` |
| Scripts | `scripts/` |

## At the start of every task
1. MUST open `context/index.md` first to see which files this task needs
2. MUST read a folder's `AGENTS.md` before editing or using anything in that folder
3. IF the task creates or renames a token, component, prop, CSS class, template or contract THEN MUST read `context/RULES.md` first and follow its checklist
4. SHOULD NOT open files the task doesn't need. Contract and token-contract JSON files are large: open only the ones for the components you use

## Rules to follow every time
- MUST use tokens (`var(--…)`) for color, spacing, font, corner radius and shadow
- MUST NOT hard-code values such as `#ff9808` or `12px` in component, template or page CSS
- Screens and templates MUST use semantic tokens (`--color-*`, `--spacing-*`, `--radius-*`, `--type-*`, `--elevation-*`). Component CSS MUST read its own component tokens (`--button-*`, `--input-*` …)
- MUST NOT use primitive tokens (`--color-brand-500`, `--spacing-16`, `--radius-8` …) outside `tokens/` and `src/styles/component-tokens.extended.css`
- MUST use an existing component first. See the list in `context/design-system.dsds.yaml`
- MUST import components from `src/components` (the public API), never from a component's inner file
- MUST use the props and values in the component's contract only. Props not in the contract don't exist
- MUST NOT use a component or variant whose status is `deprecated`. Use the one named in its `replacedBy`
- MUST name components in code by their `name`. If you only have the Figma name, look it up in `metadata.aliases` or the contract's `bindings.figma`
- MUST use icons from `context/icons/icon.dsds.yaml` (the `Icon` component) only
- MUST NOT restyle a component with `className` or `style` to change its color, spacing or radius. If no variant fits, ask
- SHOULD write on-screen copy following `context/guidelines/guidelines.dsds.yaml`

## Ask a person first
- IF no component fits the task THEN MUST NOT build a new one. Propose it first
- IF the spec or contract doesn't state a business rule THEN MUST write `NEEDS CLARIFICATION` instead of guessing
- Editing token files (`tokens/*.css`, `component-tokens.extended.css`), editing a contract's props or status, deleting a component, or changing an entry's status

## Check before you hand off
- `npm run typecheck` must pass
- `npm run lint:tokens` must report no new hard-coded values in the files you touched
- If you changed a component's CSS or source: `npm run contracts:tokens` then `npm run contracts:check`. It must end with 0 errors
- If you edited a `.dsds.yaml` file: `npm run check:docs`. It must pass
- Check every state the component's contract lists in `states`, in Light and Dark (Storybook theme toolbar)
- End with a summary of which components and tokens you used
