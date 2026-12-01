# CLAUDE.md

Claude Code reads files named CLAUDE.md. Codex and Cursor read AGENTS.md.
The line below pulls every rule in from AGENTS.md, so the team edits the rules in one place.

@AGENTS.md

## Claude only
- For any UI or design system work, use the `design-system` skill in `.claude/skills/design-system/` to pick which files to read.
- To stress-test a component with worst-case data, use the `break-ui` skill (`.agents/skills/break-ui/`). Stress stories live in `src/components/<Name>/<Name>.stress.stories.tsx`.
- Read Figma through the Figma MCP, in the Yo Design file (`oO80UEUMslWzD833Ak3YkW`), with links that include a node-id only. Read one frame at a time, never the whole file. Figma build progress is tracked in `context/contracts/figma-build-state.json`.
- To see a change, start a server from `.claude/launch.json` with the preview tools: `storybook` (port 6006), `docs` (port 5180). Don't start servers with Bash.
