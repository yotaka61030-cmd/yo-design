# icons/

Open this folder when adding an icon.

- [icon.dsds.yaml](icon.dsds.yaml): every icon name is a value of the `name` trait, and each has a `description` with its meaning
- Contract: `../contracts/icon/icon.contract.json` (props `name`, `size`, `label`)
- Source: `../../src/components/Icon/Icon.tsx` (`iconNames` lists them in code)

## Rules
- MUST use `<Icon name="…" />` from `src/components` with a name in the `name` trait only
- MUST NOT draw your own SVG or pull icons from another set
- MUST choose an icon by the meaning in its `description`, not by how it looks
- IF an icon is missing THEN ask. Adding one means adding a path in `Icon.tsx`, the `IconName` type, the contract enum, and a value here
