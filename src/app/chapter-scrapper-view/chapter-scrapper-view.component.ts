import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScribblehubScrapperService } from '../scribblehub-scrapper.service';
import { ChapterContent } from '../model/chapterContent';
import { TextReaderComponent } from '../text-reader/text-reader.component';

@Component({
  selector: 'app-chapter-scrapper-view',
  standalone: true,
  imports: [FormsModule, TextReaderComponent],
  templateUrl: './chapter-scrapper-view.component.html',
  styleUrl: './chapter-scrapper-view.component.css'
})

export class ChapterScrapperViewComponent {
  href: string = "";
  scribbleHubScrapperService: ScribblehubScrapperService;
  chapterContent:ChapterContent = new ChapterContent(["Test"]);
  constructor(scribbleHubScrapperService: ScribblehubScrapperService) {
    this.scribbleHubScrapperService = scribbleHubScrapperService;
  }
  
  async yoinkChapterContent(): Promise<void> {
    (await this.scribbleHubScrapperService
      .yoinkChapterContent(this.href))
    .map((chapterContent: ChapterContent)=>{
       this.chapterContent.chapterContent = chapterContent.chapterContent;
    });
  }
}
