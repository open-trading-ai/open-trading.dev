import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block/code-block';
import { StackFigure } from '../../shared/stack-figure/stack-figure';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-home-page',
  imports: [RouterLink, CodeBlock, StackFigure],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly urls = siteUrls;
  protected readonly tabs = [
    { id: 'local', label: 'Local stack' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'mcp', label: 'MCP' },
  ] as const;
  protected readonly activeTab = signal(0);
  private readonly tabButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('workbenchTab');

  protected readonly cloneCommands = `git clone https://github.com/open-trading-ai/OpenTrading.git
cd OpenTrading`;

  protected readonly hybridData = `make docker-run`;

  protected readonly hybridRust = `make run`;

  protected readonly hybridApi = `cd frontend
npm ci
npm run start:api`;

  protected readonly hybridWww = `cd frontend
npm run start:www`;

  protected readonly hybridHealth = `curl --fail --show-error http://localhost:3000/api/health
curl --fail --show-error http://localhost:2000/health`;

  protected readonly dockerCommands = `test -f frontend/.env || \\
  cp frontend/.env.example frontend/.env
test -f backend/.env || touch backend/.env

make docker-run-dev`;

  protected readonly dockerHealth = `curl --fail --show-error http://localhost:8080/api/health
curl --fail --show-error http://localhost:8080/trading/health`;

  protected readonly mcpRequest = `{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "market_ohlc",
    "arguments": {
      "symbol": "BTCUSDT",
      "interval": "1h",
      "exchange_id": 1,
      "limit": 20,
      "market_type": "spot"
    }
  }
}`;

  protected readonly contributions = [
    {
      number: '01',
      title: 'The workstation',
      body: 'Charts, layouts and session APIs.',
      path: 'frontend/',
      href: `${siteUrls.github}/tree/dev/frontend`,
    },
    {
      number: '02',
      title: 'Market services',
      body: 'Exchange integrations and Rust APIs.',
      path: 'backend/',
      href: `${siteUrls.github}/tree/dev/backend`,
    },
    {
      number: '03',
      title: 'Browser calculations',
      body: 'Indicator bindings compiled to WASM.',
      path: 'wasm/',
      href: `${siteUrls.github}/tree/dev/wasm`,
    },
    {
      number: '04',
      title: 'Agent integrations',
      body: 'Typed tools, parameters and dispatch.',
      path: 'backend/crates/mcp/',
      href: `${siteUrls.github}/tree/dev/backend/crates/mcp`,
    },
    {
      number: '05',
      title: 'Developer guides',
      body: 'Setup, configuration and contribution.',
      path: 'docs/',
      href: `${siteUrls.github}/tree/dev/docs`,
    },
  ] as const;

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (index + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
        next = (index - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = this.tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.activeTab.set(next);
    this.tabButtons()[next]?.nativeElement.focus();
  }
}
