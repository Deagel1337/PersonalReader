import { CommonModule } from '@angular/common';
import { Component, effect, OnInit } from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";
import { HotChapter } from "../model/HotChapter";
import { MatDialog } from "@angular/material/dialog";
import { SuccessNotificationModalComponent } from "../success-notification-modal/success-notification-modal.component";
import { FormsModule } from "@angular/forms";
import {MatPaginator, PageEvent} from "@angular/material/paginator";
import {PaginatedHotChapters} from "../../common/types";

enum SortingPreference {
  Newest = "newest",
  Oldest = "oldest"
}

@Component({
  selector: 'app-text-view',
  standalone: true,
  imports: [
    CommonModule,
    TextPreviewCardComponent,
    CustomLoaderComponent,
    FormsModule,
    MatPaginator,
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent implements OnInit {
  hotChapters: HotChapter[] = [];
  showLoader: boolean = true;
  hasSuccessfullyBookmarked: boolean = false;
  hasError: boolean = false;
  limit: number = 10;
  page: number = 0;
  length: number = 100;

  pageEvent: PageEvent | undefined;

  constructor(private scribbleHubWebCrawlerService: ScribblehubCrawlerService, public dialog: MatDialog) {
    effect(() => {
      // Es wird zum HotChapter-Signal abonniert. Wenn ein neuer Wert vorhanden ist, wird dieser in die Variable hotChapters gespeichert
      const chapters = this.scribbleHubWebCrawlerService.hotChaptersSignal();

      // Wenn chapters nicht null ist, wird die Methode sortHotChaptersByDateAscending aufgerufen und der Loader wird versteckt
      if (chapters) {
        this.hotChapters = this.sortHotChaptersByDateAscending(chapters);
        if (this.hotChapters.length > 0) {
          this.hideLoader();
        }
      }

      // Es wird noch darauf gehört, ob das setzten des Lesezeichens erfolgreich gewesen ist.
      this.hasSuccessfullyBookmarked = this.scribbleHubWebCrawlerService.hasSuccessfullyBookmarked();

      // Falls ein Error auftaucht beim Laden von Kapiteln
      this.hasError = !!this.scribbleHubWebCrawlerService.scribblehubWebCrawlerError();
    });
  }

  ngOnInit() {
    // this.scribbleHubWebCrawlerService.fetchAndSetHotChapters();
    this.fetchPaginatedHotChapters(this.page, this.limit);
    if(this.hotChapters) this.hideLoader();
  }

  handlePageEvent(event: PageEvent) {
    this.pageEvent = event;
    this.limit = event.pageSize;
    this.page = event.pageIndex;

    this.fetchPaginatedHotChapters(this.page, this.limit);
    this.scrollToTop();
  }

  fetchPaginatedHotChapters(page: number, limit: number) {
    this.scribbleHubWebCrawlerService.getPaginatorHotChapters(page, limit).subscribe({
      next: (response: PaginatedHotChapters) => {
        this.scribbleHubWebCrawlerService.hotChaptersSignal.set(response.hotChapters);
        this.length = response.length
      },
      error: () => {
        this.hasError = true;
      },
      complete: () => console.log('Completed fetching hot chapters')
    });
  }

  handleFilterChangeEvent(event: Event) {
    const filterValue = (event.target as HTMLSelectElement).value;

    if(filterValue === SortingPreference.Newest) {
      this.hotChapters = this.hotChapters.sort((a,b)=>new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if(filterValue === SortingPreference.Oldest) {
      this.hotChapters = this.hotChapters.sort((a,b)=>new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }
  }

  hideLoader(): void {
    this.showLoader = false;
  }

  openBookmarkModal(novelTitle: string) {
    if(novelTitle !== undefined) {
      const dialogRef = this.dialog.open(SuccessNotificationModalComponent, {
        data: { novelTitle: novelTitle }
      });

      dialogRef.afterClosed().subscribe(() => {
        this.scribbleHubWebCrawlerService.hasSuccessfullyBookmarked.set(false);
        this.scribbleHubWebCrawlerService.hasErrorByBookmarking.set(false);
      });

    }
  }

  private sortHotChaptersByDateAscending(hotChapters: HotChapter[]): HotChapter[] {
    return hotChapters.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  private scrollToTop() {
    const element = document.querySelector('.text-view-card-container');
    if (element) {
      element.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
