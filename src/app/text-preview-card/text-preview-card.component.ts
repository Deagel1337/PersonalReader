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

export interface DialogData {
  author: string;
  description: string;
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

  constructor(public dialog: MatDialog,
              private readonly scribbleHubCrawlerService: ScribblehubCrawlerService,
              private injector: Injector
  ) {
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }
  openDialog(): void {
    if (!this.novelData) {
      this.showLoaderOnSite();

      // Warte, bis die Daten vom Backend abgerufen wurden
      this.scribbleHubCrawlerService
        .addNovelToDatabase(this.textSource.novelURL)
        .subscribe({
          next: (novel: Novel) => {
            this.hideLoaderOnSite();
            this.novelData = novel;

            // Dialog wird geöffnet, nachdem die Daten erfolgreich geladen wurden
            const dialogRef = this.dialog.open(TextDialogComponent, {
              data: {
                author: this.textSource.author,
                description: this.novelData.description
              },
            });

            dialogRef.afterClosed().subscribe(result => {
              console.log('The dialog was closed');
            });
          },
          error: (err) => {
            console.error(`Backend returned ${err.status}`);
            this.hideLoaderOnSite();

            // Standarddaten bei Fehlern setzen
            this.novelData = {
              _id: "",
              author: "",
              chapters: [],
              description: [],
              novelURL: "",
              title: ""
            };
          }
        });
    } else {
      // Daten sind schon vorhanden, Dialog sofort öffnen
      const dialogRef = this.dialog.open(TextDialogComponent, {
        data: {
          author: this.textSource.author,
          description: this.novelData.description
        },
      });

      dialogRef.afterClosed().subscribe(result => {
        console.log('The dialog was closed');
      });
    }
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

    }
    catch {
      console.error("Couldnt Bookmark");
    }
  }
}
