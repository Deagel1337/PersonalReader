import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextOverviewDialogComponent } from './text-overview-dialog.component';

describe('TextOverviewDialogComponent', () => {
  let component: TextOverviewDialogComponent;
  let fixture: ComponentFixture<TextOverviewDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextOverviewDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TextOverviewDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
