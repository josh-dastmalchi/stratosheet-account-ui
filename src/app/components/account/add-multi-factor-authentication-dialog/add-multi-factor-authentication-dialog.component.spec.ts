import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMultiFactorAuthenticationDialogComponent } from './add-multi-factor-authentication-dialog.component';

describe('AddMultiFactorAuthenticationDialogComponent', () => {
  let component: AddMultiFactorAuthenticationDialogComponent;
  let fixture: ComponentFixture<AddMultiFactorAuthenticationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMultiFactorAuthenticationDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(
      AddMultiFactorAuthenticationDialogComponent,
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
