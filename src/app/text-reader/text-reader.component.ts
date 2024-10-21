import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ScribblehubScrapperService } from '../services/scribblehub-scrapper.service';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { ChapterContent } from '../model/chapterContent';
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {Novel} from "../model/Novel";
import {TextOverviewDialogComponent} from "../text-overview-dialog/text-overview-dialog.component";
import {INovelChapter} from "../model/NovelChapter";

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
  chapterURL: string = '';
  idCounter: number = Math.random();
  prevChapterLink: string = "";
  nextChapterLink: string = "";
  chapterTitle: string = "";
  novelId: string = "";

  constructor(
    private readonly router: Router,
    private readonly scribblehubCrawlerService: ScribblehubCrawlerService
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      console.log(navigation.extras.state)
      this.chapterURL = navigation.extras.state['header'].chapterURL;
      this.novelId = navigation.extras.state['header'].novelId;
    }
  }

  async ngOnInit() {
    // Use textContent if it's valid, otherwise fetch from the service
      try {
        await this.fetchAndSetChapterContent(this.chapterURL, this.novelId);
      } catch (error) {
        console.error("Error fetching chapter content:", error);
        this.paragraphs = ["Failed to load content."];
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
    await this.fetchAndSetChapterContent(this.nextChapterLink,this.novelId);
    this.scrollToTop(); // Optional: Scrollen nach dem Laden
  }

  async getPrevChapterContent(): Promise<void> {
    this.paragraphs = [];
    await this.fetchAndSetChapterContent(this.prevChapterLink, this.novelId);
    this.scrollToTop(); // Optional: Scrollen nach dem Laden
  }

  private async fetchAndSetChapterContent(novelURL: string, novelId: string): Promise<void> {
    this.scribblehubCrawlerService
    .getChapterContent(novelURL, novelId)
    .subscribe({
      next: (result: INovelChapter) => {
        this.paragraphs = result.chapterContent || [];
        this.prevChapterLink = result.prevChapterURL || '';
        this.nextChapterLink = result.nextChapterURL || '';
        this.chapterTitle = result.chapterTitle;
        this.novelId = result.novelId || "";
      },
      error: (err) => {
        console.error('Error fetching novel data:', err);
      }
    })
  }
}
