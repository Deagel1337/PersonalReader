import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { TextBlock } from '../model/textblock';
import { TextblockService } from '../textblock.service';
import { MatListModule } from '@angular/material/list';
@Component({
  selector: 'app-text-view',
  standalone: true,
  imports: [
    CommonModule,
    TextPreviewCardComponent,
    MatListModule
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent {
  textBlocks: TextBlock[] = [];
  textBlockService: TextblockService;
  chapters: TextBlock[] = [];
  dev: boolean = false;
  constructor(textBlockService: TextblockService){
    this.textBlockService = textBlockService;
  }

  ngOnInit(): void {
      if(!this.dev){
        this.textBlockService
        .getChapters()
        .subscribe({
        next: (data: any) => {
          this.chapters = data;
        },
        error: (err) => {
          console.error("Couldnt fetch, sorry!");
          this.chapters = this.textBlockService.getTextBlocks();
        },
        complete: () => {
          console.log("Fetching complete")
        }
        });
        console.log(this.chapters)
      }
      else {
        this.textBlockService
        .getTestChapters()
        .subscribe({
          next: (data: any) => {
            this.chapters = data;
          },
          error: () => {
            console.error("Couldnt get Test Data");
          },
          complete: () => {
            console.log("Got Test Data");
          }
        })
      }

  }
}
