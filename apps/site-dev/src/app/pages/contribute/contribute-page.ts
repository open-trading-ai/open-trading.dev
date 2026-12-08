import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block/code-block';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-contribute-page',
  imports: [RouterLink, CodeBlock],
  templateUrl: './contribute-page.html',
  styleUrl: './contribute-page.scss',
})
export class ContributePage {
  protected readonly urls = siteUrls;
  protected readonly areas = [
    {
      path: 'frontend/',
      name: 'Workstation & application API',
      detail: 'Angular UI and NestJS services. Node.js 24 and npm.',
      check: 'make lint-frontend test-frontend',
    },
    {
      path: 'backend/',
      name: 'Market data & Rust services',
      detail:
        'Exchange clients, indicators and API workflows. Use the pinned Rust toolchain.',
      check: 'make ci-backend',
    },
    {
      path: 'wasm/',
      name: 'Browser indicator bindings',
      detail:
        'Standalone Rust project. Regenerate wasm/pkg after changing bindings.',
      check: 'make ci-wasm',
    },
    {
      path: 'docs/',
      name: 'Guides & examples',
      detail:
        'Reproduce the documented setup and keep commands aligned with Make targets.',
      check: 'make test-docs',
    },
  ] as const;
  protected readonly frontendSetup = `cd frontend
npm ci
cd ..
make lint-frontend test-frontend`;
  protected readonly metadataChecks = `make metadata-check
make check-license-headers test-license-headers
make test-release test-docs`;
}
