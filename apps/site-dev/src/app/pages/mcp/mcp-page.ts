import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-mcp-page',
  imports: [RouterLink],
  templateUrl: './mcp-page.html',
  styleUrl: './mcp-page.scss',
})
export class McpPage {
  protected readonly urls = siteUrls;

  protected readonly domains = [
    {
      title: 'Markets & indicators',
      body: 'Search, browse, OHLC, order book, trades, performance, indicator bundles — the tape tools agents ask for first.',
    },
    {
      title: 'Plans & LLM catalog',
      body: 'Level helpers, trading-plan generation, provider/model lists including Ollama when you run local models.',
    },
    {
      title: 'Pattern recognition',
      body: 'Screenshot-backed recognize_pattern with optional illustration — same path the workstation uses.',
    },
    {
      title: 'Alerts & watchlists',
      body: 'Nest session CRUD: groups, firings, list membership, bulk prices. Needs a live Nest URL and optional session cookie.',
    },
  ] as const;
}
