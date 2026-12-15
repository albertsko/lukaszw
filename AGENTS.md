### Project

Static site built with Vite, Svelte 5, TypeScript, Tailwind CSS v4, and shadcn-svelte. Not SvelteKit. `mise run build` writes `dist/`, and every push to `main` deploys it to <https://albertsko.github.io/lukaszw/>.

### Commands

| Command                      | Action                                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `mise install`               | Install the tools pinned in `mise.toml`.                                                                       |
| `mise run install`           | Install npm packages from the lockfile.                                                                        |
| `mise run dev`               | Start the dev server.                                                                                          |
| `mise run fmt`               | Format all files.                                                                                              |
| `mise run fmt --check`       | Check formatting only.                                                                                         |
| `mise run check`             | Type-check Svelte and TypeScript.                                                                              |
| `mise run lint`              | Lint the design system (`@shadcn/lint`) and GitHub workflows.                                                  |
| `mise run build`             | Build `dist/`.                                                                                                 |
| `mise run preview`           | Serve `dist/` locally.                                                                                         |
| `mise run ci`                | Run all checks and build. A change is done when this passes.                                                   |
| `mise run upgrade`           | Bump mise tools to their newest release (majors included) and npm packages within their ranges, then run `ci`. |
| `mise run lock-interactions` | Renew the 6-month interaction limit. Needs a logged-in `gh`.                                                   |

### Structure

- `src/main.ts` mounts `src/App.svelte`. Global styles live in `src/app.css`.
- `src/lib/` is imported as `$lib`.
- `src/lib/components/ui/` holds shadcn-svelte components. Add one with `mise exec -- pnpm exec shadcn-svelte add <name>`, then run `mise run fmt`.
- `docs/` holds documents for people. Keep agent rules in this file only.

### Tools and env

- `mise.toml` is the only source of tool versions, env vars, and tasks. Do not add a `packageManager` field or `.nvmrc`.
- Run every command through mise. `vite.config.ts` fails without `BASE_PATH`.
- Vite puts every `VITE_*` value into the public bundle. Never put secrets in env vars.
- mise tools and npm packages must be at least 7 days old (`minimum_release_age` and `pnpm_config_minimum_release_age` in `mise.toml`). Do not lower this.
- Upgrade npm major versions by hand, one at a time.
- ESLint runs only `@shadcn/lint` (`eslint.config.js`). Fix design system errors instead of disabling rules. `src/lib/components/ui/` has relaxed rules (see `eslint.config.js`).
- Add other linters or a test framework only when the code needs them.

### Repository rules

- Issues, pull requests, wiki, projects, and discussions are disabled. Work goes straight to `main`.
- Commit and push only when asked. Use Conventional Commits.
- Pin every action by full commit SHA with a version comment. Only GitHub-owned actions and `jdx/mise-action` are allowed.

### This file

- There is no `CLAUDE.md`. Claude Code reads `AGENTS.md` directly. If a `CLAUDE.md` exists, Claude Code reads it instead of `AGENTS.md`.
- Update the Commands table when `mise.toml` tasks change.
- Write each list item on one line.
