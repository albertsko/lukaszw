# Docs

Project documents live in this directory.

## Development

All tools and env vars come from `mise.toml`. Run every command through mise:

```sh
mise install
mise run install
mise run dev
mise run ci
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to <https://albertsko.github.io/lukaszw/>.

## Repository access

The repository is public, but only `albertsko` can change it. Issues, pull requests, wiki, projects, and discussions are turned off.

GitHub limits interaction limits to 6 months. Renew the limit with:

```sh
mise run lock-interactions
```
