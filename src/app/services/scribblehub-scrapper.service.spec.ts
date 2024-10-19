import { TestBed } from '@angular/core/testing';

import { ScribblehubScrapperService } from './scribblehub-scrapper.service';

describe('ScribblehubScrapperService', () => {
  let service: ScribblehubScrapperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScribblehubScrapperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
