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
      path: 'frontend/apps/www',
      body: 'Browser interface for charts, layouts, analysis and application state. Calls the NestJS application API.',
    },
    {
      name: 'NestJS application API',
      path: 'frontend/apps/api',
      body: 'Sessions, alerts and watchlists. Delegates market and LLM work to Rust and database-backed operations to PostgREST.',
    },
    {
      name: 'Rust services',
      path: 'backend/crates',
      body: 'Exchange clients, market feeds, shared indicators and LLM workflows. The Rust API requires a configured PostgreSQL connection.',
    },
    {
      name: 'Browser WASM bindings',
      path: 'wasm',
      body: 'Exposes Rust indicator calculations in the browser. Angular consumes the committed wasm/pkg package.',
    },
    {
      name: 'MCP server',
      path: 'backend/crates/mcp',
      body: 'Typed tools for external clients and in-app chat. Dispatches to shared market code, Rust HTTP or NestJS, depending on the tool.',
    },
  ] as const;
}
