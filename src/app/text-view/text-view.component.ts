import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { TextBlock } from '../model/textblock';
import { TextblockService } from '../textblock.service';

@Component({
  selector: 'app-text-view',
  standalone: true,
  imports: [
    CommonModule,
    TextPreviewCardComponent,
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent {
  textBlocks: TextBlock[] = [];
  textBlockService: TextblockService;
  constructor(textBlockService: TextblockService){
    this.textBlockService = textBlockService;
  }

  ngOnInit(): void {
    this.textBlocks = this.textBlockService.getTextBlocks();
  }
}
