import { TestBed } from '@angular/core/testing';

import { FaostatService } from './faostat.service';

describe('FaostatService', () => {
  let service: FaostatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FaostatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
