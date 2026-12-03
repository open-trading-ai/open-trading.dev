import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-architecture-page',
  imports: [RouterLink],
  templateUrl: './architecture-page.html',
  styleUrl: './architecture-page.scss',
})
export class ArchitecturePage {
  protected readonly urls = siteUrls;

  protected readonly layers = [
    {
      name: 'Angular workstation',
      body: 'Charts, sidebar, AI chat, alerts UI. Product app lives in the OpenTrading monorepo — marketing sites stay in their own repos.',
    },
    {
      name: 'Nest',
      body: 'Session-shaped HTTP: alerts, watchlists, and the glue browsers expect. Talks to Postgres and the Rust surface where needed.',
    },
    {
      name: 'Rust API',
      body: 'Markets, feeds, order book, LLM catalog, pattern recognition. The hot path for tape and model calls.',
    },
    {
      name: 'Postgres + PostgREST',
      body: 'Durable store and a thin REST edge for data that belongs in SQL. Hybrid keep these containerized while apps run on the host.',
    },
    {
      name: 'MCP binary',
      body: 'Same product capabilities shaped for agents — stdio for Cursor, optional HTTP for inspectors. Not a second product.',
    },
  ] as const;
}
