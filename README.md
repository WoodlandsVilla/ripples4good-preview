# Ripples4Good concept preview

A rebranding exercise: the www.source4supply.co.uk website rebuilt as **Ripples4Good** (target domain ripples4good.co.za).

- Preview: https://woodlandsvilla.github.io/ripples4good-preview/
- Every page carries `<meta name="robots" content="noindex">`, and robots.txt disallows crawling.
- No CNAME file: no domain is pointed at this preview.
- Links to the existing apps keep their current addresses; only their labels change.
- See [NAMING.md](NAMING.md) for the naming map and brand notes.

## Build

- `npm ci && npm run build` builds for `/ripples4good-preview/` into `dist/`.
- The workflow `.github/workflows/publish-gh-pages.yml` builds `main` and publishes `dist/` to `gh-pages`.
