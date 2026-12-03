import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';

@Component({
  imports: [RouterModule, SiteHeader, SiteFooter],
  selector: 'ot-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
