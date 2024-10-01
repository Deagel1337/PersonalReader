import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterScrapperViewComponent } from './chapter-scrapper-view.component';

describe('ChapterScrapperViewComponent', () => {
  let component: ChapterScrapperViewComponent;
  let fixture: ComponentFixture<ChapterScrapperViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterScrapperViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChapterScrapperViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
