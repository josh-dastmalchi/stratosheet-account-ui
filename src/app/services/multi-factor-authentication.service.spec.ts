import { TestBed } from '@angular/core/testing';

import { MultiFactorAuthenticationService } from './multi-factor-authentication.service';

describe('MultiFactorAuthenticationService', () => {
  let service: MultiFactorAuthenticationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MultiFactorAuthenticationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
