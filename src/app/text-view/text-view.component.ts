import { CommonModule } from '@angular/common';
import {Component, effect, Injector, OnInit} from '@angular/core';
import { TextPreviewCardComponent } from '../text-preview-card/text-preview-card.component';
import { TextBlock } from '../model/textblock';
import { TextblockService } from '../services/textblock.service';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
import { ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {HotChapter} from "../model/HotChapter";
import {MatDialog} from "@angular/material/dialog";
import {SuccessNotificationModalComponent} from "../success-notification-modal/success-notification-modal.component";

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
    CustomLoaderComponent
  ],
  templateUrl: './text-view.component.html',
  styleUrl: './text-view.component.css'
})
export class TextViewComponent implements OnInit {
  hotChapters: HotChapter[] = [];
  showLoader: boolean = true;
  hasSuccessfullyBookmarked: boolean = false;
  selectedNovelTitle: string = "";
  hasError: boolean = false;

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

  ngOnInit() {
    this.scribbleHubWebCrawlerService.fetchAndSetHotChapters();
    if(this.hotChapters) this.hideLoader();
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
}
