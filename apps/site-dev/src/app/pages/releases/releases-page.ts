import { Component } from '@angular/core';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-releases-page',
  templateUrl: './releases-page.html',
  styleUrl: './releases-page.scss',
})
export class ReleasesPage {
  protected readonly urls = siteUrls;

  protected readonly cadence = [
    {
      title: 'Stable',
      body: 'Versioned GitHub Release after CI, desktop assets, and image publish. Version bumps via make version-set; CHANGELOG first.',
    },
    {
      title: 'pre-release tip',
      body: 'Mutable image tag for the hosted demo and day-to-day pulls: ghcr.io/open-trading-ai/open-trading:pre-release from the docker-build-push-dev workflow on dev.',
    },
    {
      title: 'Changelog',
      body: 'Human-readable notes live in docs/CHANGELOG.md — that is the narrative source, not social posts.',
    },
  ] as const;
}
