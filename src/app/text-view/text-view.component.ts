import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { TextBlock } from '../model/textblock';
import { TextblockService } from '../textblock.service';
import { MatListModule } from '@angular/material/list';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
@Component({
  selector: 'app-text-view',
  standalone: true,
  imports: [
    CommonModule,
    TextPreviewCardComponent,
    MatListModule,
    CustomLoaderComponent
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent {
  textBlocks: TextBlock[] = [];
  textBlockService: TextblockService;
  chapters: TextBlock[] = [];
  dev: boolean = false;
  showLoader: boolean = true;

  constructor(textBlockService: TextblockService){
    this.textBlockService = textBlockService;
  }
  
  hideLoader(): void {
    // Loader soll versteckt werden
    const loadingElement = document.getElementById('loading');
      
    if (loadingElement) {
      loadingElement.style.display = 'none';
    }
  }

  ngOnInit(): void {
      if(!this.dev){
        this.textBlockService
        .getChapters()
        .subscribe({
        next: (data: any) => {
          if(data) this.hideLoader();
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
