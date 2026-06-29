import { TestBed } from '@angular/core/testing';

import { AboutServicesTs } from './about.service.js';

describe('AboutServicesTs', () => {
  let service: AboutServicesTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AboutServicesTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
