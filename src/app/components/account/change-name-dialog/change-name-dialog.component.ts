import { Component, inject } from '@angular/core';
import { UserStoreService } from 'src/app/stores/user-store.service';
import { UserService } from 'src/app/services/user.service';
import { DialogOpenerService } from 'src/app/services/dialog-opener.service';

export function openChangeNameDialog(dialog: DialogOpenerService): void {
  dialog.open<ChangeNameDialogComponent, never, never>(
    ChangeNameDialogComponent,
    'small',
    false,
  );
}

@Component({
  selector: 'app-change-name-dialog',
  imports: [],
  templateUrl: './change-name-dialog.component.html',
  styleUrl: './change-name-dialog.component.scss',
})
export class ChangeNameDialogComponent {
  private userStore = inject(UserStoreService);
  private userService = inject(UserService);


  public async save(): Promise<void> {
    // TODO
  }
}
