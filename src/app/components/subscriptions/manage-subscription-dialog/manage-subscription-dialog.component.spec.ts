import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSubscriptionDialogComponent } from './manage-subscription-dialog.component';

describe('ManageSubscriptionComponent', () => {
  let component: ManageSubscriptionDialogComponent;
  let fixture: ComponentFixture<ManageSubscriptionDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ManageSubscriptionDialogComponent],
    });
    fixture = TestBed.createComponent(ManageSubscriptionDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
