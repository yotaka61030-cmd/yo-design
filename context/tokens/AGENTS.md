# tokens/

Open this folder when choosing a color, spacing, type style, corner radius, shadow or icon size.

- [tokens.dsds.yaml](tokens.dsds.yaml): how the layers fit (entry `token-layers`), what each token group is for, and rules for the tokens that are easy to misuse. Read this before choosing
- Values (exported from Figma, Light and Dark):
  - `../../tokens/primitives.css`: raw values. Never use directly
  - `../../tokens/semantic.css`: **the tokens pages and templates use**. Find the exact variable name here
  - `../../tokens/components.css`: component tokens from Figma
  - `../../src/styles/component-tokens.extended.css`: component tokens not in Figma yet
- Every token a component reads, and what it aliases: `../contracts/<id>/<id>.tokens.contract.json`

## Rules
- MUST use semantic tokens such as `var(--color-foreground-primary)` in pages and templates
- MUST NOT use primitives such as `--color-brand-500`, `--spacing-16` or `--radius-8`
- Type: MUST use the composite style, `font: var(--type-body-default)`, not separate size and weight values
- Themes: only color tokens change between Light and Dark. MUST NOT write `[data-theme="dark"]` overrides in component or page CSS
- IF no token fits THEN MUST ask. Never invent a new value or variable
- MUST NOT edit `tokens/*.css` yourself. They come from Figma. Changes go through a person
