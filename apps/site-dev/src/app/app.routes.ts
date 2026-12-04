import { Route } from '@angular/router';
import { ArchitecturePage } from './pages/architecture/architecture-page';
import { ContributePage } from './pages/contribute/contribute-page';
import { GetStartedPage } from './pages/get-started/get-started-page';
import { HomePage } from './pages/home/home-page';
import { McpPage } from './pages/mcp/mcp-page';
import { ReleasesPage } from './pages/releases/releases-page';

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', component: HomePage, title: 'OpenTrading developers — Build the workstation' },
  { path: 'get-started', component: GetStartedPage, title: 'Get started — OpenTrading developers' },
  { path: 'architecture', component: ArchitecturePage, title: 'Architecture — OpenTrading developers' },
  { path: 'mcp', component: McpPage, title: 'MCP — OpenTrading developers' },
  { path: 'contribute', component: ContributePage, title: 'Contribute — OpenTrading developers' },
  { path: 'releases', component: ReleasesPage, title: 'Releases — OpenTrading developers' },
  { path: '**', redirectTo: '' },
];
