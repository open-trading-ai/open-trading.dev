import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CodeBlock } from '../../shared/code-block/code-block';
import { StackFigure } from '../../shared/stack-figure/stack-figure';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-get-started-page',
  imports: [RouterLink, CodeBlock, StackFigure],
  templateUrl: './get-started-page.html',
  styleUrl: './get-started-page.scss',
})
export class GetStartedPage {
  protected readonly urls = siteUrls;
  protected readonly clone = `git clone https://github.com/open-trading-ai/OpenTrading.git
cd OpenTrading`;
  protected readonly envFiles = `test -f frontend/.env || \\
  cp frontend/.env.example frontend/.env
test -f backend/.env || touch backend/.env`;
  protected readonly backendEnv = `POSTGRES_HOST=localhost
POSTGRES_PORT=5433
POSTGRES_NAME=open_trading
POSTGRES_USER_API=rust_api
POSTGRES_PASSWORD_API=dev-secret-rust-api
POSTGRES_SSLMODE=disable`;
  protected readonly hybridData = `make docker-run`;
  protected readonly hybridPiecewise = `make docker-build-sql
make docker-run-sql`;
  protected readonly hybridRest = `make docker-run-rest`;
  protected readonly hybridRust = `make run`;
  protected readonly hybridApi = `cd frontend
npm ci
npm run start:api`;
  protected readonly hybridWww = `cd frontend
npm run start:www`;
  protected readonly hybridHealth = `curl --fail --show-error http://localhost:3000/api/health
curl --fail --show-error http://localhost:2000/health`;
  protected readonly dockerStart = `test -f frontend/.env || \\
  cp frontend/.env.example frontend/.env
test -f backend/.env || touch backend/.env
make docker-run-dev`;
  protected readonly dockerHealth = `curl --fail --show-error http://localhost:8080/api/health
curl --fail --show-error http://localhost:8080/trading/health`;
  protected readonly hybridPorts = [
    {
      port: '4200',
      service: 'Angular',
      path: 'Workstation UI',
    },
    {
      port: '3000',
      service: 'NestJS',
      path: 'Application API',
    },
    {
      port: '2000',
      service: 'Rust API',
      path: 'Markets and LLM',
    },
    {
      port: '5433',
      service: 'PostgreSQL',
      path: 'Docker data',
    },
    {
      port: '2345',
      service: 'PostgREST',
      path: 'Docker data',
    },
  ] as const;
  protected readonly dockerPorts = [
    {
      port: '8080',
      service: 'Complete Docker UI',
      path: 'nginx + Nest + Rust',
    },
    {
      port: '8181',
      service: 'MCP HTTP',
      path: 'Loopback only',
    },
  ] as const;
}
