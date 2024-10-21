import { CommonModule } from '@angular/common';
import {Component, effect} from '@angular/core';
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
  hotChapters: HotChapter[] = [];
  dev: boolean = false;
  showLoader: boolean = true;

  constructor(private scribbleHubWebCrawlerService: ScribblehubCrawlerService ){
    effect(() => {
      const chapters = this.scribbleHubWebCrawlerService.hotChaptersSignal();
      if (chapters) {
        this.hotChapters = chapters;
        if (this.hotChapters.length > 0) {
          this.hideLoader();
        }
      }
    });
  }

  hideLoader(): void {
    this.showLoader = false;
  }

  async ngOnInit(): Promise<void> {
    this.scribbleHubWebCrawlerService.fetchAndSetHotChapters();
    console.log(this.hotChapters)
    if(this.hotChapters) this.hideLoader();
  }
}
