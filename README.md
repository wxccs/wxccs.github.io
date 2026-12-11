# WXCCS pages site

Bilingual (English / 中文) project portal for every repository published by the
[WXCCS organization](https://github.com/wxccs).

Built with Vue 3, Vite, Element Plus, Vue Router (history mode) and vue-i18n.
The site is a static build and is published to GitHub Pages.

## Featured projects

| Project | Description |
| --- | --- |
| [radius](https://github.com/wxccs/radius) | RADIUS protocol library for Go |
| [tacacs](https://github.com/wxccs/tacacs) | TACACS+ protocol suite for Go |
| [caddy2-radius-auth](https://github.com/wxccs/caddy2-radius-auth) | RADIUS authentication module for Caddy 2 |
| [caddy2-tacacs-auth](https://github.com/wxccs/caddy2-tacacs-auth) | TACACS+ authentication module for Caddy 2 |
| [tinyurl](https://github.com/wxccs/tinyurl) | Self-hosted URL shortener |
| [python3-dnf-plugin-custom-headers](https://github.com/wxccs/python3-dnf-plugin-custom-headers) | DNF4 plugin for custom HTTP headers |
| [totem](https://github.com/wxccs/totem) | Cross-platform two-factor authenticator |

## Development

```sh
npm install
npm run dev        # dev server at http://localhost:5173/
npm test           # Vitest unit tests
npm run typecheck  # vue-tsc
npm run build      # production build in dist/
npm run preview    # preview the production build
```

The Vite `base` is derived from `GITHUB_REPOSITORY` in Actions: it is `/` for
the organization root repository `wxccs.github.io` and `/<repo>/` for project
repositories. Override it with the `VITE_BASE` environment variable when
deploying under a different path or a custom domain.

### SPA deep links

GitHub Pages has no server-side rewrite support. The production build copies
`dist/index.html` to `dist/404.html`, so GitHub Pages serves the app shell for
deep links such as `/projects/radius`. Vue Router then renders the matching
page while the browser keeps the clean path. The initial request for such a
deep link still returns an HTTP `404` status; use a host with rewrite support
if deep links must return `200`.

## Adding or updating a project

Project content is defined in `src/data/projects.ts`. Every entry carries
English and Chinese text for the tagline, summary, description and feature
list. The unit tests in `src/data/projects.spec.ts` enforce bilingual
completeness, unique slugs and the expected repository coverage.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which tests the site,
builds it and deploys the `dist` directory through GitHub Actions Pages.

GitHub publishes an organization root site at <https://wxccs.github.io> only
when the repository is named `wxccs.github.io`, so this repository uses that
name.

The workflow asks `actions/configure-pages` to enable Pages when it is not
already configured. If the repository token is not allowed to change Pages
settings, enable it once manually:

1. Open **Settings → Pages** in the repository.
2. Set **Source** to **GitHub Actions**.
3. Re-run the deploy workflow.

Production URL: <https://wxccs.github.io/>
