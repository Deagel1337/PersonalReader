import { Component, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { CommonModule } from '@angular/common';
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";
import { SuccessNotificationModalComponent } from "../success-notification-modal/success-notification-modal.component";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: 'app-chapter-scrapper-view',
  standalone: true,
  imports: [
    FormsModule,
    CustomLoaderComponent,
    CommonModule,
  ],
  templateUrl: './chapter-scrapper-view.component.html',
  styleUrl: './chapter-scrapper-view.component.css'
})

export class ChapterScrapperViewComponent {
  href: string = "";
  isScrapping: boolean = false;
  hasError: boolean = false;

  constructor(protected scribbleHubCrawlerService: ScribblehubCrawlerService, public dialog: MatDialog) {
    effect(() => {
      const userSelectedNovel = this.scribbleHubCrawlerService.userSelectedNovel();

      if(userSelectedNovel) {
          this.isScrapping = false;
          this.scribbleHubCrawlerService.setBookmarkNovel(userSelectedNovel.novelURL);

          if(this.scribbleHubCrawlerService.hasSuccessfullyBookmarked() && !this.isScrapping) {
            this.openSuccessModal(userSelectedNovel?.title || "");
          }
      }
      if (this.scribbleHubCrawlerService.hasErrorByBookmarking()) {
        this.hasError = true;
        this.isScrapping = false;
      }
    });
  }

  public openSuccessModal(novelTitle: string): void {
    const dialogRef = this.dialog.open(SuccessNotificationModalComponent, {
      data: {
        novelTitle: novelTitle
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      this.scribbleHubCrawlerService.userSelectedNovel.set(null);
      this.scribbleHubCrawlerService.hasSuccessfullyBookmarked.set(false);

      // Setzt die Texteingabe zurück
      this.href = "";
    });
  }

  public scrapeChapter() {
    this.isScrapping = true;
    this.scribbleHubCrawlerService.fetchAndSetUserSelectedNovel(this.href, false);
  }

  goBackToStandardView() {
    this.scribbleHubCrawlerService.userSelectedNovel.set(null);
    this.scribbleHubCrawlerService.hasErrorByBookmarking.set(false);
    this.hasError = false;
    this.isScrapping = false;
  }
}
