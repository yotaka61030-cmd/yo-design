# Yo Design System Context

> Table of contents for all context. Every line links to a file and says when to open it.
> `.dsds.yaml` files follow Design System Doc Spec (DSDS) 0.23 https://designsystemdocspec.org
> Contracts (`*.contract.json`) follow `contracts/contract.schema.json` and `contracts/token-contract.schema.json`.

## Which file to open, and when

| Task | Open |
| --- | --- |
| Create or rename a token, component, prop, class or contract | [RULES.md](RULES.md) |
| Find out what the system has, and what's deprecated | [design-system.dsds.yaml](design-system.dsds.yaml) |
| Import the library, set the theme, run Storybook | [setup/](setup/AGENTS.md) |
| Choose a color, spacing, radius, type or shadow | [tokens/](tokens/AGENTS.md) |
| Lay out a page or stack surfaces | [styles/](styles/AGENTS.md) |
| Decide whether and how to use a component | [components/](components/AGENTS.md), then that component's file |
| Use a component's exact props, states, anatomy and tokens | [contracts/](contracts/AGENTS.md), then that component's contract |
| Build a page from a template | [patterns/](patterns/AGENTS.md) |
| Add an icon | [icons/](icons/AGENTS.md) |
| Write copy, check accessibility, add motion | [guidelines/](guidelines/AGENTS.md) |
| Build a product feature | [features/](features/AGENTS.md) |

## Registry
- [design-system.dsds.yaml](design-system.dsds.yaml): every component in the system with its status, shared rules, and components that don't have a contract yet

## Setup
- [setup/getting-started.dsds.yaml](setup/getting-started.dsds.yaml): import the library and CSS, set the theme, load the font, run Storybook

## Tokens
- Values live in CSS, exported from Figma: `../tokens/primitives.css` → `../tokens/semantic.css` → `../tokens/components.css` (+ `../src/styles/component-tokens.extended.css`)
- [tokens/tokens.dsds.yaml](tokens/tokens.dsds.yaml): when to use each semantic token, when not to, and what to use instead

## Styles
- [styles/styles.dsds.yaml](styles/styles.dsds.yaml): spacing scale for layout, surface layers and elevation

## Components (usage rules) and contracts (API)
Each component has a usage spec in `components/` and a contract pair in `contracts/<id>/`.

| Component | Usage | Contract | Token contract |
| --- | --- | --- | --- |
| Avatar | [avatar.dsds.yaml](components/avatar.dsds.yaml) | [contract](contracts/avatar/avatar.contract.json) | [tokens](contracts/avatar/avatar.tokens.contract.json) |
| Badge | [badge.dsds.yaml](components/badge.dsds.yaml) | [contract](contracts/badge/badge.contract.json) | [tokens](contracts/badge/badge.tokens.contract.json) |
| Button | [button.dsds.yaml](components/button.dsds.yaml) | [contract](contracts/button/button.contract.json) | [tokens](contracts/button/button.tokens.contract.json) |
| Card | [card.dsds.yaml](components/card.dsds.yaml) | [contract](contracts/card/card.contract.json) | [tokens](contracts/card/card.tokens.contract.json) |
| Checkbox | [checkbox.dsds.yaml](components/checkbox.dsds.yaml) | [contract](contracts/checkbox/checkbox.contract.json) | [tokens](contracts/checkbox/checkbox.tokens.contract.json) |
| Dialog | [dialog.dsds.yaml](components/dialog.dsds.yaml) | [contract](contracts/dialog/dialog.contract.json) | [tokens](contracts/dialog/dialog.tokens.contract.json) |
| Icon | [icons/icon.dsds.yaml](icons/icon.dsds.yaml) | [contract](contracts/icon/icon.contract.json) | [tokens](contracts/icon/icon.tokens.contract.json) |
| Link | [link.dsds.yaml](components/link.dsds.yaml) | [contract](contracts/link/link.contract.json) | [tokens](contracts/link/link.tokens.contract.json) |
| Menu | [menu.dsds.yaml](components/menu.dsds.yaml) | [contract](contracts/menu/menu.contract.json) | [tokens](contracts/menu/menu.tokens.contract.json) |
| ProgressBar | [progressbar.dsds.yaml](components/progressbar.dsds.yaml) | [contract](contracts/progressbar/progressbar.contract.json) | [tokens](contracts/progressbar/progressbar.tokens.contract.json) |
| RadioGroup | [radiogroup.dsds.yaml](components/radiogroup.dsds.yaml) | [contract](contracts/radiogroup/radiogroup.contract.json) | [tokens](contracts/radiogroup/radiogroup.tokens.contract.json) |
| Select | [select.dsds.yaml](components/select.dsds.yaml) | [contract](contracts/select/select.contract.json) | [tokens](contracts/select/select.tokens.contract.json) |
| Separator | [separator.dsds.yaml](components/separator.dsds.yaml) | [contract](contracts/separator/separator.contract.json) | [tokens](contracts/separator/separator.tokens.contract.json) |
| Switch | [switch.dsds.yaml](components/switch.dsds.yaml) | [contract](contracts/switch/switch.contract.json) | [tokens](contracts/switch/switch.tokens.contract.json) |
| Tabs | [tabs.dsds.yaml](components/tabs.dsds.yaml) | [contract](contracts/tabs/tabs.contract.json) | [tokens](contracts/tabs/tabs.tokens.contract.json) |
| TextField | [textfield.dsds.yaml](components/textfield.dsds.yaml) | [contract](contracts/textfield/textfield.contract.json) | [tokens](contracts/textfield/textfield.tokens.contract.json) |
| Tooltip | [tooltip.dsds.yaml](components/tooltip.dsds.yaml) | [contract](contracts/tooltip/tooltip.contract.json) | [tokens](contracts/tooltip/tooltip.tokens.contract.json) |

Components without a contract yet (Accordion, SectionHeading, Stat, the field parts, and the motion and 3D components) are listed in [design-system.dsds.yaml](design-system.dsds.yaml).

## Patterns
- [patterns/company-profile.dsds.yaml](patterns/company-profile.dsds.yaml): one-page company profile (marketing site), built in `src/templates/CompanyProfile`

## Icons
- [icons/icon.dsds.yaml](icons/icon.dsds.yaml): every icon name with its meaning, and sizes

## Guidelines
- [guidelines/guidelines.dsds.yaml](guidelines/guidelines.dsds.yaml): writing, motion, and the shared accessibility rules

## Features
- [features/yotech-website/AGENTS.md](features/yotech-website/AGENTS.md): Yo/Tech company website and its user journeys
