# open-trading.dev

Developer Angular site for [open-trading.dev](https://open-trading.dev)
(apex only in this wave). Astro reference docs will live in this repo later as
`apps/docs`.

## App

- Nx workspace with Angular app **`site-dev`** (not named `www`)
- Brand kit under `brand/` (OT mark, tokens, voice)
- Static container: multi-stage `Dockerfile` → nginx on port **8080**

## Local

```bash
npm ci
npx nx serve site-dev
npx nx build site-dev
```

## Container

```bash
docker compose build
docker compose up
# http://localhost:8089
```

Image tag default: `ghcr.io/open-trading-ai/site-dev:latest`.
