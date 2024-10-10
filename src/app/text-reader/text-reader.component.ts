import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChapterContent } from '../model/chapterContent';
import { ScribblehubScrapperService } from '../scribblehub-scrapper.service';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";

@Component({
  selector: 'app-text-reader',
  standalone: true,
  imports: [CustomLoaderComponent],
  templateUrl: './text-reader.component.html',
  styleUrls: ['./text-reader.component.css']  // Corrected property name
})

export class TextReaderComponent implements OnInit {
  textContent: string[] | null = [];
  paragraphs: string[] = [];
  href: string = '';

  constructor(
    private readonly router: Router,
    private readonly scribbleHubScrapperService: ScribblehubScrapperService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.href = navigation.extras.state['header'];
    }
  }

  async ngOnInit() {
    // Check for localStorage availability and retrieve stored paragraphs if available
    if (typeof localStorage !== 'undefined') {
      const storedContent = localStorage.getItem('paragraphs');
      this.textContent = storedContent ? JSON.parse(storedContent) : null;
    } else {
      this.textContent = ["Nothing"];
    }

    // Use textContent if it's valid, otherwise fetch from the service
    if (this.textContent && this.textContent.length > 0) {
      this.renderParagraphs();
    } else {
      try {
        const chapterContents = await this.scribbleHubScrapperService.yoinkChapterContent(this.href);
        this.paragraphs = chapterContents.map((content: ChapterContent) => content.chapterContent).flat();
      } catch (error) {
        console.error("Error fetching chapter content:", error);
        this.paragraphs = ["Failed to load content."];
      }
    }
  }

  *generateParagraphs(): Generator<string> {
    for (const element of this.textContent ?? []) {
      yield element;
    }
  }

  renderParagraphs(): void {
    const generator = this.generateParagraphs();
    let result = generator.next();

    while (!result.done) {
      this.paragraphs.push(result.value);
      result = generator.next();
    }

    if (this.paragraphs.length === 0) {
      this.paragraphs.push("Nothing Received");
    }
  }
}
