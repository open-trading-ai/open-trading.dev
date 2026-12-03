# open-trading.dev

Developer Angular site for [open-trading.dev](https://open-trading.dev)
(apex only). Astro reference docs will live in this repo later as `apps/docs`.

## App

- Nx workspace with Angular app **`site-dev`** (not named `www`)
- Brand kit under `brand/` (OT mark, tokens, voice, motion)
- Routes: `/`, `/get-started`, `/architecture`, `/mcp`, `/contribute`,
  `/releases`
- Static container: multi-stage `Dockerfile` → nginx on port **8080**

## Local

```bash
npm ci
npm start
npm run lint
npm run build
```

## Container

```bash
docker compose build
docker compose up
# http://localhost:8089
```

Image: `ghcr.io/open-trading-ai/site-dev:latest`

## Deploy

Keep the GHCR package **private**. `make login-ghcr-ot` reads
`/srv/open-trading.ai/.env` on the VPS (`GHCR_USERNAME` / `GHCR_TOKEN`) — same
login used for `site-ai` and the demo image.

1. **Image** — push to `dev` (or run **Publish site-dev image** in Actions) so
   `ghcr.io/open-trading-ai/site-dev:latest` exists.
2. **Laptop** — stubs already on VPS from foundations; re-upload if compose
   changed: from `itc-vps`, `make upload-ot-site-dev`.
3. **VPS**:

```bash
cd /srv/itc-vps
make update-ot-site-dev
```

Run Make **on the VPS**, not on the laptop. TLS for `open-trading.dev` is
already issued (`init-ot-site-dev`).
