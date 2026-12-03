import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly urls = siteUrls;

  protected readonly tracks = [
    {
      title: 'Get started',
      body: 'Clone, hybrid ports, Docker all-in-one — pick a path and actually boot the stack.',
      link: '/get-started',
    },
    {
      title: 'Architecture',
      body: 'Rust markets API, Nest session surface, Angular workstation, Postgres — how the pieces talk.',
      link: '/architecture',
    },
    {
      title: 'MCP',
      body: 'Typed tools for external AIs: markets, plans, alerts, watchlists. Same product, agent-shaped.',
      link: '/mcp',
    },
    {
      title: 'Contribute',
      body: 'Checks, license honesty, and how to land a change without surprising CI.',
      link: '/contribute',
    },
  ] as const;
}
