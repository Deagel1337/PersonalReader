import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TextPreviewCardComponent } from './text-preview-card/text-preview-card.component';
import { TextblockService } from './textblock.service';
import { TextBlock } from './model/textblock';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    TextPreviewCardComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  textBlocks: TextBlock[] = [];
  textBlockService: TextblockService;
  constructor(textBlockService: TextblockService){
    this.textBlockService = textBlockService;
  }

  ngOnInit(): void {
    this.textBlocks = this.textBlockService.getTextBlocks();
  }
}
