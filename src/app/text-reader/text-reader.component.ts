import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChapterContent } from '../model/chapterContent';
import { ScribblehubScrapperService } from '../scribblehub-scrapper.service';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-text-reader',
  standalone: true,
  imports: [
    CustomLoaderComponent,
    CommonModule, 
    RouterLink, 
    RouterLinkActive, 
    RouterOutlet
  ],
  templateUrl: './text-reader.component.html',
  styleUrls: ['./text-reader.component.css']  // Corrected property name
})
export class TextReaderComponent implements OnInit {
  textContent: string[] | null = [];
  paragraphs: string[] = [];
  href: string = '';
  idCounter: number = Math.random();
  prevChapterLink: string = "";
  nextChapterLink: string = "";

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
      this.textContent = [""];
    }

    // Use textContent if it's valid, otherwise fetch from the service
    if (this.textContent && this.textContent.length > 0) {
      this.renderParagraphs();
    } else {
      try {
        await this.fetchAndSetChapterContent(this.href);
      } catch (error) {
        console.error("Error fetching chapter content:", error);
        this.paragraphs = ["Failed to load content."];
        
      }
    }
  }
  private async fetchAndSetChapterContent(href: string): Promise<void> {
    const chapterContent = (await this.scribbleHubScrapperService.yoinkChapterContent(this.href))[0];
        this.paragraphs = chapterContent.chapterContent;
        this.prevChapterLink = chapterContent.prevLink;
        this.nextChapterLink = chapterContent.nextLink;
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

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollToBottom(): void {
    window.scrollTo({
      top: document.body.scrollHeight, // Scrolls to the bottom of the page
      behavior: 'smooth' // Enables smooth scrolling
    });
  }

  trackByParagraph(index: number, paragraph: string): string {
    return `${index}-${paragraph}`;
  }

  async getNextChapterContent(): Promise<void> {
    await this.fetchAndSetChapterContent(this.nextChapterLink)
  }

  async getPrevChapterContent(): Promise<void> {
    this.paragraphs = [];
    await this.fetchAndSetChapterContent(this.prevChapterLink)
  }
}
