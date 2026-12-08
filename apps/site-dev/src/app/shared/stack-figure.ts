/**
 * Canonical local-stack ASCII figure.
 * Keep identical to product docs/DEVELOPMENT.md and Astro get-started/develop/DocsHome.
 */
export const STACK_FIGURE = `  Two local stacks — pick one. Do not mix.

  ┌─ Hybrid (develop) ─────────────────────────────────────────┐
  │  Browser ──► localhost:4200  Angular (host)                │
  │                 │                                          │
  │                 ▼                                          │
  │            Nest :3000 (host)                               │
  │                 │                                          │
  │                 ▼                                          │
  │            Rust :2000 (host)                               │
  │                 │                                          │
  │                 ▼                                          │
  │   Docker data:  Postgres :5433   PostgREST :2345           │
  │                                                            │
  │  First time / cold data:  make docker-run                  │
  │    (or: docker-build-sql → docker-run-sql → docker-run-rest)│
  │  Host apps (3 terminals): make run · start:api · start:www │
  │  Later session, data still up: start only the 3 host apps  │
  │    (“apps only” shortcut — still this stack, still :4200)  │
  └────────────────────────────────────────────────────────────┘

  ┌─ Complete Docker (evaluate) ───────────────────────────────┐
  │  Browser ──► localhost:8080  nginx + Nest + Rust + DB      │
  │                 (one container: open-trading)              │
  │  MCP HTTP loopback: 127.0.0.1:8181                         │
  │  Command: make docker-run-dev                              │
  └────────────────────────────────────────────────────────────┘

  MCP (hybrid): client → bash .cursor/scripts/open-trading-mcp.sh
                → tools call Nest :3000 and/or Rust :2000`;
