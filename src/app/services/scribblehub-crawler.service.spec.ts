import { TestBed } from '@angular/core/testing';

import { ScribblehubCrawlerService } from './scribblehub-crawler.service';

describe('ScribblehubCrawlerService', () => {
  let service: ScribblehubCrawlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScribblehubCrawlerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
