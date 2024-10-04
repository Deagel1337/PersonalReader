import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ScribblehubScrapperService } from '../scribblehub-scrapper.service';
import { ChapterContent } from '../model/chapterContent';
import { TextReaderComponent } from '../text-reader/text-reader.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-chapter-scrapper-view',
  standalone: true,
  imports: [
    FormsModule,
    TextReaderComponent,
    RouterLink],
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
    if(JSON.parse(localStorage.getItem("paragraphs")??"") !== "") {
      (await this.scribbleHubScrapperService
        .yoinkChapterContent(this.href))
      .forEach((chapterContent: ChapterContent)=>{
         this.chapterContent.chapterContent = chapterContent.chapterContent;
      });
      localStorage.setItem("paragraphs",JSON.stringify(this.chapterContent.chapterContent));
    } else {
      this.chapterContent = new ChapterContent(JSON.parse(localStorage.getItem("paragraphs")??""));
    }
  }
}
