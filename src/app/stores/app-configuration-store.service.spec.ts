import { TestBed } from '@angular/core/testing';

import { AppConfigurationStoreService } from './app-configuration-store.service';

describe('AppConfigurationStoreService', () => {
  let service: AppConfigurationStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppConfigurationStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
