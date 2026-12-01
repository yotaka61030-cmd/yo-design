---
name: design-system
description: >-
  Picks the Yo Design System context files that match the task. Use when
  building or editing UI, placing a component, choosing a color, spacing or
  type token, adding an icon, writing on-screen copy, building a page from a
  template, editing a component contract, or reviewing whether work uses the
  design system correctly.
---

# Design system router

This skill holds no design system knowledge itself. Its job is to say which files a task needs,
so the AI reads only what's necessary and the context doesn't overflow.

## Steps
1. Read `context/index.md`
2. Find the row (or rows) in the table below that match the task
3. Read that folder's `AGENTS.md`, then open only the files the task needs
4. Do the work, run the checks in `AGENTS.md` (root), then summarize which components and tokens you used

| Task | Read |
| --- | --- |
| Place or use a component | `context/design-system.dsds.yaml`, then `context/components/<id>.dsds.yaml` (when to use) and `context/contracts/<id>/<id>.contract.json` (props, states, anatomy) |
| Create a token or component, or rename anything | `context/RULES.md` (naming, where it goes, the file checklist) |
| Edit a component's code or CSS | the above, plus `context/contracts/<id>/<id>.tokens.contract.json` and `context/contracts/AGENTS.md` |
| Choose a color, spacing, radius, type or shadow | `context/tokens/tokens.dsds.yaml`, then the token in `tokens/semantic.css` |
| Lay out a page or stack surfaces | `context/styles/styles.dsds.yaml` |
| Add an icon | `context/icons/icon.dsds.yaml` |
| Write copy | entry `content` in `context/guidelines/guidelines.dsds.yaml` |
| Add motion or 3D | entry `motion` in `context/guidelines/guidelines.dsds.yaml` |
| Build a marketing page | `context/patterns/company-profile.dsds.yaml`, then `context/features/yotech-website/AGENTS.md` |
| Review work | the dsds spec and contract of every component used, and `shared-a11y` in `context/guidelines/guidelines.dsds.yaml` |

In `.dsds.yaml` files, read the rules in `sections` with `kind: guidelines`, both `for: all` and `for: agent`.
If an item has only `refs` with `rel: same-as`, open the rule it links to.
A component's `specs` points to its contract. When a `.dsds.yaml` and a contract disagree on props or values, the contract wins.

## Don't
- Open every file in `context/` at once, or every contract
- Guess a value you can't find in the files. Say you couldn't find it and ask
