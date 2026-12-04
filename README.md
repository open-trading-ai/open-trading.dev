# open-trading.dev

Developer Angular site for [open-trading.dev](https://open-trading.dev)
(apex only) plus Astro Starlight docs for
[docs.open-trading.dev](https://docs.open-trading.dev).

## Apps

| App            | Role                                                 |
| -------------- | ---------------------------------------------------- |
| **`site-dev`** | Angular developer narrative (Nx) — never named `www` |
| **`docs`**     | Astro Starlight reference docs (`apps/docs`)         |

Brand kit under `brand/` (OT mark, tokens, voice, motion).

### site-dev routes

`/`, `/get-started`, `/architecture`, `/mcp`, `/contribute`, `/releases`

The Angular homepage uses local IBM Plex fonts, a keyboard-accessible
Local stack / Architecture / MCP workbench, and an indexed local setup guide.
Workbench examples are static: they do not execute commands or call an MCP
server. Use Left/Right or Home/End to change tabs. The mobile navigation
supports Escape to close and restore focus to its toggle.

Content sources in the
[product repository](https://github.com/open-trading-ai/OpenTrading):
`docs/DEVELOPMENT.md` for Docker setup and persistence,
`frontend/README.md` and `wasm/README.md` for service boundaries, and
`backend/crates/mcp/src/tools/markets.rs` and
`backend/crates/shared/src/markets/ohlc.rs` for the `market_ohlc` request
and its decoded candle-array result.
Keep these examples aligned with their contracts; do not present them as live output.

### docs routes

`/`, `/get-started/`, `/develop/`, `/mcp/`, `/security/`, `/releasing/`

## Local

```bash
# Angular site
npm ci
npm start
npm run lint
npm run build

# Astro docs
cd apps/docs && npm ci && npm run dev
# build: npm run build
```

## Containers

```bash
# site-dev → http://localhost:8089
docker compose build && docker compose up

# docs → http://localhost:8090
docker compose -f docker-compose.docs.yml build
docker compose -f docker-compose.docs.yml up
```

Images:

- `ghcr.io/open-trading-ai/site-dev:latest`
- `ghcr.io/open-trading-ai/site-docs:latest`

## Deploy

Keep GHCR packages **private**. `make login-ghcr-ot` reads
`/srv/open-trading.ai/.env` on the VPS.

### Developer site

1. Push `dev` (publishes `site-dev`)
2. VPS: `make update-ot-site-dev`

### Docs

1. DNS A/AAAA for `docs.open-trading.dev` → same VPS as apex
2. Push `dev` (publishes `site-docs`)
3. Laptop: `make upload-ot-site-docs` and `make upload-apache` (then rebuild
   Apache on VPS so `ot-site-docs.conf` is present)
4. VPS: `make init-ot-docs EMAIL=…` then `make update-ot-site-docs`

Run Make **on the VPS** for start/update/init (except laptop uploads).
