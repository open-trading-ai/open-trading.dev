# OpenTrading brand voice (EN)

## One line

OpenTrading is a source-available trading workstation — charts, exchanges, and
AI workflows you can run yourself — with a hosted demo when you want to try
before you install.

## Tone

- Technical and concrete: name the command, its prerequisites and its result.
- Clear rather than combative: no jokes about other tools, documentation or users.
- Explain service boundaries, persistence and session behavior without hype.

## Do

- Use the colorful toucan and the OpenTrading name as the navigation identity.
- Prefer verbs tied to actions: run locally, inspect the architecture, call a tool.
- Say “source-available / BUSL-1.1”, not “open source”.
- Label code as static examples; distinguish requests, response excerpts and real output.
- Verify commands against the product development guide and tools against the MCP contracts.
- Keep risk and legal visible without drowning the page.

## Do not

- Purple AI gradients, crypto-bro slang, or “revolutionary platform” filler.
- Fake dashboards of stats, floating badge stickers, or inset hero cards.
- Repeat the product site's serif composition on the developer site.
- Use the toucan in a hero or overlay it on a chart.
- Soften disclaimers or bury hosted-demo limits.

## Developer visual system

IBM Plex Sans (400–700) and IBM Plex Mono (400), served locally with their OFL
licenses. Use neutral charcoal surfaces, off-white type, neutral rules and a white
primary action. The homepage pairs a full-width split hero with a docked
technical workbench, indexed sections and a contrasting paper-colored setup
guide. No decorative live indicators, colored terminal dots or looping effects.

Use the colorful toucan in the developer header and main footer identity. Keep
the symbolic OT mark by the footer copyright and as the favicon. The header
uses an optimized export of the supplied
`OpenTrading Toucan Brand Identity Sheet (3).png`. The developer footer uses
`OpenTrading Toucan Brand Identity Sheet (7).png`; the documentation footer uses
`OpenTrading Toucan Brand Identity Sheet (9).png`. Originals are unchanged.

Secondary pages use large sans-serif openings, indexed sections and concrete
reference material: setup sequences, a branching architecture map, MCP request
contracts, contribution checks and release channels. Keep site recipes
**runnable** (clone, real `npm run` lines, separate terminals). Put the Make
encyclopedia and long walkthroughs in the docs.

Local stacks are a **visual HTML diagram** (two panels: Hybrid flow vs Complete
Docker), shared by site-dev (`ot-stack-figure`) and docs (`StackDiagram.astro`).
Never dump box-drawing ASCII or markdown fences as the stack “schema” on the
website. Copy buttons belong on shell/config only — not on diagrams.

- Two stacks only: Hybrid (`:4200`) and Complete Docker (`:8080`). Call the
  later-session path “Hybrid shortcut (sometimes called apps only)” — same UI
  port. Never present apps-only as a third stack.
- `make docker-run` is Hybrid data; `make docker-run-dev` is Complete Docker.
- Every shell/config block on the Angular site uses the shared copy button.
- Differentiate Docker's named data volume from the hybrid SQL service's
  anonymous volume. Put deletion warnings next to destructive commands.
- Describe MCP requirements per tool; not every market tool calls the Rust HTTP
  API. Show result shapes instead of fabricated market prices.
- Separate expected release outputs from assets actually published. State
  mutable-tag, unsigned-installer and database-upgrade limitations plainly.
- Keep fragment navigation on the current Angular route and move keyboard focus
  to the destination heading when an in-page action is activated.
