import { CommonModule } from '@angular/common';
import {Component, effect, Injector, OnInit} from '@angular/core';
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
export class TextViewComponent implements OnInit {
  hotChapters: HotChapter[] = [];
  showLoader: boolean = true;

  constructor(private scribbleHubWebCrawlerService: ScribblehubCrawlerService){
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

  ngOnInit() {
    this.scribbleHubWebCrawlerService.fetchAndSetHotChapters();
    if(this.hotChapters) this.hideLoader();
  }
}
