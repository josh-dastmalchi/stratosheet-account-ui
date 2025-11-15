import { TestBed } from '@angular/core/testing';
import { CustomSvgIconRegistryService } from './custom-svg-icon-registry.service';

describe('CustomSvgIconRegistryService', () => {
  let service: CustomSvgIconRegistryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomSvgIconRegistryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
