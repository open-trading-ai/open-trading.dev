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
`docs/DEVELOPMENT.md` for local modes (Docker / hybrid / apps-only) and persistence,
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

Pushing to `dev` publishes both images. Keep the GHCR packages private.
