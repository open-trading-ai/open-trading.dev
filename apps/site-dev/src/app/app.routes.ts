import { Route } from '@angular/router';
import { ArchitecturePage } from './pages/architecture/architecture-page';
import { ContributePage } from './pages/contribute/contribute-page';
import { GetStartedPage } from './pages/get-started/get-started-page';
import { HomePage } from './pages/home/home-page';
import { McpPage } from './pages/mcp/mcp-page';
import { ReleasesPage } from './pages/releases/releases-page';

export const appRoutes: Route[] = [
  { path: '', pathMatch: 'full', component: HomePage },
  { path: 'get-started', component: GetStartedPage },
  { path: 'architecture', component: ArchitecturePage },
  { path: 'mcp', component: McpPage },
  { path: 'contribute', component: ContributePage },
  { path: 'releases', component: ReleasesPage },
  { path: '**', redirectTo: '' },
];
