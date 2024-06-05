import { TestBed } from '@angular/core/testing';

import { TextblockService } from './textblock.service';

describe('TextblockService', () => {
  let service: TextblockService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TextblockService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
