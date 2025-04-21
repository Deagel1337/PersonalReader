import {Component, EventEmitter, Input, Output} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PreviewTextPipe } from '../pipes/preview-text.pipe';
import { MatDialog } from '@angular/material/dialog';
import { MatTooltip } from '@angular/material/tooltip';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { CommonModule } from '@angular/common';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
import { HotChapter } from "../model/HotChapter";
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";

@Component({
  selector: 'app-text-preview-card',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    PreviewTextPipe,
    CommonModule,
    CustomLoaderComponent,
    MatTooltip
  ],
  templateUrl: './text-preview-card.component.html',
  styleUrl: './text-preview-card.component.css'
})

export class TextPreviewCardComponent {
  @Input() textSource : HotChapter =  {
    novelTitle: "",
    novelURL: "",
    chapterLink: "",
    chapterTitle: "",
    author: "",
    createdAt: ""
  };

  @Output()
  selectedNovelTitle = new EventEmitter<string>();

  showLoader: boolean = false;


  constructor(public dialog: MatDialog, private readonly scribbleHubCrawlerService: ScribblehubCrawlerService) {
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  openDialog(): void {
    // Dialog wird geöffnet, nachdem die Daten erfolgreich geladen wurden
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        novelUrl: this.textSource.novelURL,
        isHotChapterDescription: true,
        novelChapterUrl: this.textSource.chapterLink
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      // this.scribbleHubCrawlerService.userSelectedNovel.set(null);
    });
  }

  openChapterDialog(): void {
    // Dialog öffnen, nachdem das Novel gesetzt wurde
    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        novelURL: this.textSource.novelURL,
        isHotChapter: true,
      }
    });

    // Sicherstellen, dass der Loader wieder ausgeblendet wird
    dialogRef.afterClosed().subscribe(() => {
      this.hideLoaderOnSite();
    });
  }

  bookmarkChapter(): void {
      this.scribbleHubCrawlerService.setBookmarkNovel(this.textSource.novelURL);
      this.selectedNovelTitle.emit(this.textSource.novelTitle);
  }
}
