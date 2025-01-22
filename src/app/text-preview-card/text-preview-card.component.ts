import {Component, effect, Injector, Input} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PreviewTextPipe } from '../pipes/preview-text.pipe';
import { RouterLink } from '@angular/router';
import { MatDialog, MatDialogActions } from '@angular/material/dialog';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { CommonModule } from '@angular/common';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';
import { HotChapter } from "../model/HotChapter";
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";
import {Novel} from "../model/Novel";

@Component({
  selector: 'app-text-preview-card',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    PreviewTextPipe,
    CommonModule,
    CustomLoaderComponent
  ],
  templateUrl: './text-preview-card.component.html',
  styleUrl: './text-preview-card.component.css'
})

export class TextPreviewCardComponent{
  @Input() textSource : HotChapter =  {
    novelTitle: "",
    novelURL: "",
    chapterLink: "",
    chapterTitle: "",
    author: "",
    createdAt: ""
  }
  showLoader: boolean = false;

  constructor(public dialog: MatDialog,
              private readonly scribbleHubCrawlerService: ScribblehubCrawlerService,
  ) {
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  openDialog(): void {
    // Dialog wird geöffnet, nachdem die Daten erfolgreich geladen wurden
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        novelURL: this.textSource.novelURL,
        isHotChapterDescription: true,
        novelChapterUrl: this.textSource.chapterLink
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      this.scribbleHubCrawlerService.userSelectedNovel.set(null);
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

    dialogRef.afterClosed().subscribe(() => {
      this.hideLoaderOnSite(); // Sicherstellen, dass der Loader wieder ausgeblendet wird
    });
  }

  bookmarkChapter(): void {
    try {
      this.scribbleHubCrawlerService.setBookmarkNovel(this.textSource.novelURL);
    }
    catch {
      console.error("Couldnt Bookmark");
    }
  }
}
