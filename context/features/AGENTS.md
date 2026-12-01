# features/

Feature-level context. Product teams write it and the design system owner reviews it.
One folder per feature. Start by copying `_template/`.

- [yotech-website/](yotech-website/AGENTS.md): Yo/Tech company website and its user journeys
- [_template/](_template/AGENTS.md): template for a new feature

## Rules
- MUST use components and patterns from the design system. Never build a feature-only component without asking
- Feature rules may add to the shared rules but MUST NOT contradict them
- SHOULD map a feature's journeys in Storybook with JourneyMap (data in `src/stories/journeys/`)
