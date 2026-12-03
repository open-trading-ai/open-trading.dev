import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { siteUrls } from '../../site-urls';

@Component({
  selector: 'ot-contribute-page',
  imports: [RouterLink],
  templateUrl: './contribute-page.html',
  styleUrl: './contribute-page.scss',
})
export class ContributePage {
  protected readonly urls = siteUrls;
}
