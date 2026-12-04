import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-releases-page',
  imports: [RouterLink],
  templateUrl: './releases-page.html',
  styleUrl: './releases-page.scss',
})
export class ReleasesPage {
  protected readonly urls = siteUrls;
  protected readonly channels = [
    {
      name: 'Stable release',
      tag: 'release-vx.y.z',
      body: 'Versioned release from a prepared commit. CI and desktop builds must pass before assets and images are published.',
      output: 'Desktop packages · versioned images · latest image tag',
    },
    {
      name: 'Development preview',
      tag: 'dev-preview',
      body: 'Rolling desktop and image preview from dev. Experimental, mutable and not code-signed. Does not update latest.',
      output: 'Desktop packages · dev-preview image tag',
    },
    {
      name: 'Rolling tip image',
      tag: 'pre-release',
      body: 'The all-in-one image used for the hosted demo and day-to-day image testing. Separate from the desktop preview workflow.',
      output: 'Product image · mutable pre-release tag',
    },
  ] as const;
  protected readonly platforms = [
    {
      name: 'Linux',
      arch: 'x64',
      electron: 'AppImage, deb, rpm',
      tauri: 'AppImage, deb, rpm',
    },
    {
      name: 'Windows',
      arch: 'x64',
      electron: 'NSIS installer',
      tauri: 'NSIS, MSI',
    },
    {
      name: 'macOS',
      arch: 'ARM64',
      electron: 'dmg, zip',
      tauri: 'dmg',
    },
  ] as const;
  protected readonly verify = 'sha256sum -c SHA256SUMS';
}
