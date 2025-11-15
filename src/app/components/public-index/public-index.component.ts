import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { FooterComponent } from '../footer/footer.component';
import { AppConfigurationStoreService } from 'src/app/stores/app-configuration-store.service';
@Component({
  selector: 'app-public-index',
  templateUrl: './public-index.component.html',
  styleUrl: './public-index.component.scss',
  imports: [RouterModule, MatProgressSpinnerModule, FooterComponent],
})
export class PublicIndexComponent implements OnInit, OnDestroy {
  private appConfigurationStore = inject(AppConfigurationStoreService);
  private router = inject(Router);

  public isLoading = true;

  private routerEventSubscription: Subscription | undefined;

  ngOnInit(): void {
    this.appConfigurationStore.initialize().then(() => {
      this.isLoading = false;

      if (this.appConfigurationStore.appConfiguration.user) {
        this.router.navigate(['/account']);
        return;
      }
    });
  }

  ngOnDestroy(): void {
    this.routerEventSubscription?.unsubscribe();
  }
}
