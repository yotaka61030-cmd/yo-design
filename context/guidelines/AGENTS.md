# guidelines/

Open this folder when writing on-screen copy, adding motion, or checking accessibility before handing off.

- [guidelines.dsds.yaml](guidelines.dsds.yaml)
  - entry `content`: voice and writing rules. The glossary of agreed terms is still empty (NEEDS CLARIFICATION)
  - entry `motion`: animation, scroll and 3D rules
  - shared `shared-a11y`: shared accessibility rules that every component links to with `same-as`

## Rules
- MUST NOT change the `id` of a shared rule, because components link to that id
- MUST check the Storybook Accessibility panel (axe) on every story you add or change
