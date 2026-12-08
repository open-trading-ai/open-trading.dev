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
  protected readonly clone = `git clone https://github.com/open-trading-ai/OpenTrading.git
cd OpenTrading`;
  protected readonly start = `test -f frontend/.env || \\
  cp frontend/.env.example frontend/.env
test -f backend/.env || touch backend/.env
make docker-run-dev`;
  protected readonly health = `curl http://localhost:8080/api/health
curl http://localhost:8080/trading/health`;
  protected readonly hybrid = `make docker-run
make run`;
  protected readonly frontend = `cd frontend
npm ci
npm run start:api`;
  protected readonly browser = `cd frontend
npm run start:www`;
  protected readonly ports = [
    {
      port: '8080',
      service: 'Docker app',
      path: 'Complete stack · browser entry',
    },
    { port: '4200', service: 'Angular', path: 'Hybrid · workstation UI' },
    { port: '3000', service: 'NestJS', path: 'Hybrid · application API' },
    {
      port: '2000',
      service: 'Rust API',
      path: 'Hybrid · market and LLM services',
    },
    { port: '5433', service: 'PostgreSQL', path: 'Hybrid data · Docker' },
    { port: '2345', service: 'PostgREST', path: 'Hybrid data · Docker' },
    {
      port: '8181',
      service: 'MCP HTTP',
      path: 'Development · local client entry',
    },
  ] as const;
}
