import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextPreviewCardComponent } from './text-preview-card.component';

describe('TextPreviewCardComponent', () => {
  let component: TextPreviewCardComponent;
  let fixture: ComponentFixture<TextPreviewCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextPreviewCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TextPreviewCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
