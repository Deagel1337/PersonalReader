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
import {ChapterDetails} from "../../common/types";
import {INovelChapter} from "../model/NovelChapter";
import {IBookmark} from "../model/Bookmark";

export interface DialogData {
  author?: string;
  description?: string;
  novelURL: string;
}

@Component({
  selector: 'app-text-preview-card',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    PreviewTextPipe,
    MatDialogActions,
    RouterLink,
    CommonModule,
    CustomLoaderComponent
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
    author: ""
  }
  novelData?: Novel;
  showLoader: boolean = false;
  bookmarkedNovels: IBookmark[] | null = null;

  constructor(public dialog: MatDialog,
              private readonly scribbleHubCrawlerService: ScribblehubCrawlerService,
              private injector: Injector
  ) {
    effect(() => {
      const bookmarkedNovels: IBookmark[] = this.scribbleHubCrawlerService.bookmarkedNovels() || [];
      if(bookmarkedNovels.length > 0) {
        this.bookmarkedNovels = bookmarkedNovels;
      }
    });
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }
  openDialog(): void {
    // Dialog wird geöffnet, nachdem die Daten erfolgreich geladen wurden
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        novelURL: this.textSource.novelURL,
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  openChapterDialog(): void {
    if(!this.novelData) {

      // Dialog öffnen, nachdem das Novel gesetzt wurde
      const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
        data: {
          novelURL: this.textSource.novelURL
        }
      });

      dialogRef.afterClosed().subscribe(() => {
        console.log('The dialog was closed');
        this.hideLoaderOnSite(); // Sicherstellen, dass der Loader wieder ausgeblendet wird
      });
    }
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
