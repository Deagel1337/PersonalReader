import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextBookmarkComponent } from './text-bookmark.component';

describe('TextBookmarkComponent', () => {
  let component: TextBookmarkComponent;
  let fixture: ComponentFixture<TextBookmarkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextBookmarkComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TextBookmarkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
