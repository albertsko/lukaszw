# Docs

Project documents live in this directory.

## Development

All tools and env vars come from `mise.toml`. Run every command through mise:

```sh
mise install
mise run install
mise run dev
```

## Design system lint

`mise run lint` runs ESLint with [`@shadcn/lint`](https://github.com/shadcn-ui/lint). It reports raw palette colors, arbitrary values, unknown classes, inline styles, and restyled or dynamically styled shadcn components. Components in `src/lib/components/ui/` are checked only for raw colors. Rules live in `eslint.config.js`.

## Before you push

Run:

```sh
mise run fmt
mise run ci
```

## Updates

`mise run upgrade` bumps mise tools to their newest release, including major versions, and updates npm packages within their `package.json` ranges. Then it runs `ci`. Review the diff before you commit. Upgrade npm major versions by hand.

mise tools and npm packages must be at least 7 days old. `minimum_release_age` in `mise.toml` and `minimumReleaseAge` in `pnpm-workspace.yaml` set this rule.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which runs `mise run ci` and publishes `dist/` to <https://albertsko.github.io/lukaszw/>.

## Repository access

The repository is public, but only `albertsko` can change it. Issues, pull requests, wiki, projects, and discussions are turned off.

GitHub limits interaction limits to 6 months. Check the expiry with `gh api repos/albertsko/lukaszw/interaction-limits`. Renew it with a logged-in `gh`:

```sh
mise run lock-interactions
```
