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
import { NovelService } from "../services/novel.service";
import { StateService } from "../services/state.service";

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


  constructor(
    public dialog: MatDialog,
    private readonly novelService: NovelService,
    private readonly stateService: StateService
  ) {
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
      this.novelService.bookmarkNovel(this.textSource.novelURL).subscribe({
        next: () => {
          this.stateService.hasSuccessfullyBookmarked.set(true);
          this.selectedNovelTitle.emit(this.textSource.novelTitle);
        },
        error: () => {
          this.stateService.hasErrorByBookmarking.set(true);
        }
      });
  }
}
