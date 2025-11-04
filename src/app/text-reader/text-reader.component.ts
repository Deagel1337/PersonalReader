import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {CustomLoaderComponent} from "../custom-loader/custom-loader.component";
import {CommonModule} from '@angular/common';
import {ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {NovelService} from "../services/novel.service";
import {StateService} from "../services/state.service";
import {INovelChapter} from "../model/NovelChapter";
/* TODO:
    2. Einen Button, der die Kapitel des Novels anzeigt, die Kapitel können dann gefetched werden, vielleicht, die in
    den Redis-Cache speichern, um nicht dauerhaft aus der MongoDb zu holen. Diese liegen dort dann von einer halben
    Stunde bis zur einer ganzen Stunde*/
@Component({
  selector: 'app-text-reader',
  standalone: true,
  imports: [
    CustomLoaderComponent,
    CommonModule,
  ],
  templateUrl: './text-reader.component.html',
  styleUrls: ['./text-reader.component.css']
})
export class TextReaderComponent implements OnInit {
  @ViewChild('paragraphContainer', { static: false }) paragraphContainer!: ElementRef;
  novelUrl: string = "";
  chapterURL: string = '';
  novelChapter: INovelChapter | null = null;
  loader = false;

  constructor(
    private readonly novelService: NovelService,
    private readonly stateService: StateService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit() {
    if(!this.route.queryParams) {
      this.route.params.subscribe(this.handleRouteParams.bind(this));
    } else {
      this.route.queryParams.subscribe(this.handleRouteParams.bind(this));

      if(!this.chapterURL && !this.novelUrl) {
        this.route.params.subscribe(this.handleRouteParams.bind(this));
      }
    }
  }

  private handleRouteParams(params: {[key: string]: any}) {
    const { chapterURL, novelUrl } = params;
    this.chapterURL = chapterURL;
    this.novelUrl = novelUrl;
    if(this.chapterURL && this.novelUrl) {
      this.fetchAndSetChapterContent(this.chapterURL, this.novelUrl);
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
      element.scrollTop = this.easeInOutQuad(currentTime, start, change, duration);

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

  getNextChapterContent() {
    if(this.novelChapter?.nextChapterURL) {
      this.fetchAndSetChapterContent(this.novelChapter?.nextChapterURL,this.novelUrl);
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { chapterURL: this.novelChapter?.nextChapterURL, novelUrl: this.novelUrl },
        queryParamsHandling: 'merge'
      }).then(() => {
        this.novelChapter = null;
      });
      this.scrollToTop();
    }
    else {
      alert("This is the newest chapter!");
    }
  }

  getPrevChapterContent() {
    if(this.novelChapter?.prevChapterURL) {
      this.fetchAndSetChapterContent(this.novelChapter.prevChapterURL, this.novelUrl);
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { chapterURL: this.novelChapter?.prevChapterURL, novelUrl: this.novelUrl },
        queryParamsHandling: 'merge'
      });
      this.scrollToTop(); // Optional: Scrollen nach dem Laden
    } else {
      alert("This is the last chapter!")
    }
  }

  private fetchAndSetChapterContent(chapterUrl: string, novelUrl: string){
    this.loader = true;
    this.novelService
    .getChapterContent(chapterUrl, novelUrl)
    .subscribe({
      next: (result: INovelChapter) => {
        this.novelChapter = result;
        this.stateService.novelWithChapterContent.set(result);
        this.loader = false;
      },
      error: (err) => {
        console.error('Error fetching novel data:', err);
        if(!this.novelChapter) {
          this.novelChapter = {
            chapterUrl: "",
            chapterTitle: "Not Found",
            chapterContent:  ["Failed to fetch chapter data"]
          }
        }

      }
    })
  }
}
