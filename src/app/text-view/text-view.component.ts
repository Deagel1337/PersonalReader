import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { TextBlock } from '../model/textblock';
import { TextblockService } from '../services/textblock.service';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
import { ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {HotChapter} from "../model/HotChapter";

@Component({
  selector: 'app-text-view',
  standalone: true,
  imports: [
    CommonModule,
    TextPreviewCardComponent,
    CustomLoaderComponent
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent {
  textBlocks: TextBlock[] = [];
  chapters: HotChapter[] = [];
  dev: boolean = false;
  showLoader: boolean = true;

  constructor(private scribbleHubWebCrawlerService: ScribblehubCrawlerService ){
  }

  hideLoader(): void {
    this.showLoader = false;
  }

  async ngOnInit(): Promise<void> {
    this.scribbleHubWebCrawlerService
    .getHotChapters()
    .subscribe({
    next: (data: HotChapter[]) => {
      if(data) this.hideLoader();
      this.chapters = data;
    },
    error: (err) => {
      console.error(`Backend returned ${err.status}`);
      this.chapters = [];
      this.hideLoader();
    },
    complete: () => {
      console.log("Fetching complete")
    }
    });
  }
}
