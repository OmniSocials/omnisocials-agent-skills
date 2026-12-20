# CLAUDE.md

## Project Overview

This is the OmniSocials agent-skills package. It provides a CLI tool and SKILL.md for AI agents to manage social media across 13 platforms (14 channels) via the OmniSocials API.

## Structure

- `skills/omnisocials/scripts/omnisocials.js` - Zero-dependency Node.js CLI (the tool agents call). Lives inside the skill folder so `npx skills add` installs ship it; the old `scripts/omnisocials.js` root path is a require-shim kept for existing clones.
- `skills/omnisocials/SKILL.md` - Instructions for AI agents (the brain)
- `skills/omnisocials-*/` - Five standalone social media workflows. Each has a SKILL.md and agents/openai.yaml. Keep each usable with pasted input and no credentials.
- `.claude-plugin/marketplace.json` - Claude Code plugin discovery
- `tests/` - vitest test files

## Development

```bash
npm install        # Install vitest
npm test           # Run tests
npm run test:watch # Watch mode
```

## Testing locally

```bash
npx skills add . --skill omnisocials   # Install only the CLI
npm run test:skills                   # Check every selector and the bundle
```

After editing a standalone skill, run `npm run skills:sync -- /path/to/omnisocials-agent-skills` in the website's `frontend/` folder. Add `--check` to verify the website copies. The website uses those files for copy, Markdown, discovery and ZIP downloads.

## Key Design Decisions

- Single-file CLI with zero dependencies (Node 18+ built-in fetch)
- SKILL.md is the primary deliverable - it's what makes agents effective
- Not published to npm - distributed via `npx skills add` only
- Config priority: CLI flag > env var > project config > global config
