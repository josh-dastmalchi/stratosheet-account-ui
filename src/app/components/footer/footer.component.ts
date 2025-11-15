import { Component, inject } from '@angular/core';
import { APP_URLS, AppUrls } from 'src/app/models/app-urls';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  public privacyUrl: string;
  public termsUrl: string;

  constructor() {
    const appUrls = inject<AppUrls>(APP_URLS);

    this.privacyUrl = `${appUrls.publicUrl}/privacy`;
    this.termsUrl = `${appUrls.publicUrl}/terms`;
  }
}
