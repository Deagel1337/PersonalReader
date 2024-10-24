import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextReaderComponent } from '../text-reader/text-reader.component';
import { RouterLink } from '@angular/router';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { CommonModule } from '@angular/common';
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";

@Component({
  selector: 'app-chapter-scrapper-view',
  standalone: true,
  imports: [
    FormsModule,
    TextReaderComponent,
    RouterLink,
    CustomLoaderComponent,
    CommonModule
],
  templateUrl: './chapter-scrapper-view.component.html',
  styleUrl: './chapter-scrapper-view.component.css'
})

export class ChapterScrapperViewComponent {
  href: string = "";
  constructor(protected scribbleHubCrawlerService: ScribblehubCrawlerService) {
  }

}
