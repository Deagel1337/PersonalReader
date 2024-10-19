import { Component, Input } from '@angular/core';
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

  constructor(public dialog: MatDialog, private readonly scribbleHubCrawlerService: ScribblehubCrawlerService) {
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }

  openDialog(): void {
    // Novel wird angelegt, um Daten zu speichern (Vorübergehend als Cache)
    // TODO Aufjedenmal schauen, ob die Datenbank viel Speicher dafür verbraucht
    if(!this.novelData) {
      this.showLoaderOnSite();
      this.createNovelForHotChapter();
    }
    this.hideLoaderOnSite();

    // Dialog wird geöffnet
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        author: this.textSource.author,
        description: this.novelData?.description
      },
    });

    // Für den Event, wenn das Dialog geschlossen wird
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  async openChapterDialog(): Promise<void> {
    // Daten für die Übersicht aus dem Backend holen
    this.showLoaderOnSite();
    let novelData;
    this.scribbleHubCrawlerService
      .addNovelToDatabase(this.novelData?._id || "")
      .subscribe((result: Novel) => {
        novelData = result.chapters;
    });

    // Daten dem Dialog übergeben
    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        chapters: novelData
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.hideLoaderOnSite();
    });
  }

  bookmarkChapter(): void {
    try {

    }
    catch {
      console.error("Couldnt Bookmark");
    }
  }

  private createNovelForHotChapter(): void {
    this.scribbleHubCrawlerService
      .addNovelToDatabase(this.textSource.novelURL)
      .subscribe({
        next: (novel:Novel) => {
          if(novel) this.hideLoaderOnSite();

          this.novelData = novel;
        },
        error: (err) => {
          console.error(`Backend returned ${err.status}`);

          this.hideLoaderOnSite();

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
  }
}
