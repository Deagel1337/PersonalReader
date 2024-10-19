import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ScribblehubScrapperService } from '../services/scribblehub-scrapper.service';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { ChapterContent } from '../model/chapterContent';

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
  styleUrls: ['./text-reader.component.css']
})
export class TextReaderComponent implements OnInit {
  @ViewChild('paragraphContainer', { static: false }) paragraphContainer!: ElementRef;

  textContent: string[] | null = [];
  paragraphs: string[] = [];
  href: string = '';
  idCounter: number = Math.random();
  prevChapterLink: string = "";
  nextChapterLink: string = "";
  chapterTitle: string = "";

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
    this.smoothScrollTo(this.paragraphContainer.nativeElement, 0, 300); // 300ms für die Animation
  }

  scrollToBottom(): void {
    this.smoothScrollTo(this.paragraphContainer.nativeElement, this.paragraphContainer.nativeElement.scrollHeight, 300); // 300ms für die Animation
  }

  private smoothScrollTo(element: HTMLElement, target: number, duration: number) {
    const start = element.scrollTop;
    const change = target - start;
    const increment = 20; // Zeitintervall in Millisekunden

    let currentTime = 0;

    const animateScroll = () => {
      currentTime += increment;
      const val = this.easeInOutQuad(currentTime, start, change, duration);
      element.scrollTop = val;

      if (currentTime < duration) {
        requestAnimationFrame(animateScroll);
      }
    };

    animateScroll();
  }

  private easeInOutQuad(t: number, b: number, c: number, d: number): number {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  trackByParagraph(index: number, paragraph: string): string {
    return `${index}-${paragraph}`;
  }

  async getNextChapterContent(): Promise<void> {
    this.paragraphs = [];
    await this.fetchAndSetChapterContent(this.nextChapterLink);
    this.scrollToTop(); // Optional: Scrollen nach dem Laden
  }

  async getPrevChapterContent(): Promise<void> {
    this.paragraphs = [];
    await this.fetchAndSetChapterContent(this.prevChapterLink);
    this.scrollToTop(); // Optional: Scrollen nach dem Laden
  }

  private async fetchAndSetChapterContent(href: string): Promise<void> {
    let chapterContent: ChapterContent = await this.scribbleHubScrapperService.yoinkChapterContent(href);

    if(chapterContent !== undefined){
      this.href = href;
      this.paragraphs = chapterContent.chapterContent;
      this.prevChapterLink = chapterContent.prevLink;
      this.nextChapterLink = chapterContent.nextLink;
      this.chapterTitle = chapterContent.chapterTitle;
    }
    else {
      this.paragraphs = [];
    }
  }
}
