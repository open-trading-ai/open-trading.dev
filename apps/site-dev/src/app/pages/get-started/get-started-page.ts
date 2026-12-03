import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-get-started-page',
  imports: [RouterLink],
  templateUrl: './get-started-page.html',
  styleUrl: './get-started-page.scss',
})
export class GetStartedPage {
  protected readonly urls = siteUrls;

  protected readonly ports = [
    { port: ':4200', role: 'Angular workstation (host hybrid)' },
    { port: ':3000', role: 'Nest session / alerts / watchlists' },
    { port: ':2000', role: 'Rust markets API' },
    { port: ':8080', role: 'Docker all-in-one UI' },
    { port: ':8181', role: 'MCP HTTP (loopback)' },
  ] as const;
}
