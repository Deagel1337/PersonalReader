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
  chapters: TextBlock[] = [];

  constructor(textBlockService: TextblockService){
    this.textBlockService = textBlockService;
  }

  ngOnInit(): void {
    if(!sessionStorage.getItem('currentChapters')){
      this.textBlockService
      .getChapters()
      .subscribe({
       next: (data: any) => {
         this.chapters = data;
         sessionStorage.setItem('currentChapters',this.chapters.toString());
       },
       error: (err) => {
         console.error(err);
         this.chapters = this.textBlockService.getTextBlocks();
       },
       complete: () => {
         console.log("Fetching complete")
       }
      });
    } else {
      this.chapters = JSON.parse(sessionStorage.getItem('currentChapters'));
    }
  } 
}
