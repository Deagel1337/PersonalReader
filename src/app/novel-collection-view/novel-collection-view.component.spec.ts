import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NovelCollectionViewComponent } from './novel-collection-view.component';

describe('NovelCollectionViewComponent', () => {
  let component: NovelCollectionViewComponent;
  let fixture: ComponentFixture<NovelCollectionViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NovelCollectionViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NovelCollectionViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
