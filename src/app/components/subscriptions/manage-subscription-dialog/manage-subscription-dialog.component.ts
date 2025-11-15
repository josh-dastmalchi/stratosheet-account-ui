import { Component, inject } from '@angular/core';
import {
  MatDialog,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export function openManageSubscriptionDialog(dialog: MatDialog) {
  return dialog.open(ManageSubscriptionDialogComponent, {
    width: '30rem',
    height: '36rem',
  });
}

@Component({
  selector: 'app-manage-subscription-dialog',
  templateUrl: './manage-subscription-dialog.component.html',
  styleUrls: ['./manage-subscription-dialog.component.scss'],
  imports: [
    MatDialogContent,
    MatProgressSpinnerModule,
    MatDialogActions,
    MatButtonModule,
    MatDialogClose,
  ],
})
export class ManageSubscriptionDialogComponent {
  public manageSubscriptionLink: SafeResourceUrl;
  public isLoading = true;
  public hasError = false;
  constructor() {
    const domSanitizer = inject(DomSanitizer);
    const baseUrl = inject<string>('BASE_API_URL' as any);

    this.manageSubscriptionLink = domSanitizer.bypassSecurityTrustResourceUrl(
      `${baseUrl}/chargebee/portal`,
    );
  }

  public onLoaded(event: Event) {
    // The way angular injects the iframe causes the onload event to fire twice, once before the actual URL is bound
    if (event?.target instanceof HTMLIFrameElement) {
      if (event.target.src) {
        this.isLoading = false;
      }
    }
  }

  public onError() {
    this.isLoading = false;
    this.hasError = true;
  }
}
