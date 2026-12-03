import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  protected readonly urls = siteUrls;
}
