import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly urls = siteUrls;
  protected readonly year = new Date().getFullYear();

  /** Reopens the consent banner served by ga-consent.js (absent outside prod hosts). */
  protected openCookieSettings(): void {
    const consent = (window as Window & { otConsent?: { open?: () => void } })
      .otConsent;
    if (consent && typeof consent.open === 'function') {
      consent.open();
    }
  }
}
