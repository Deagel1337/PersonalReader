import { Component, Input } from '@angular/core';
import { TextBlock } from '../model/textblock';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PreviewTextPipe } from '../preview-text.pipe';
import { RouterLink } from '@angular/router';
import { MatDialog, MatDialogActions } from '@angular/material/dialog';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { CommonModule } from '@angular/common';
import { TextblockService } from '../textblock.service';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { OverviewChapterDetails } from '../model/novelOverviewData';
import { CustomLoaderComponent } from '../custom-loader/custom-loader.component';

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
  @Input() textSource : TextBlock = new TextBlock("NULL","NULL","NULL","NULL","NULL","NULL","NULL");
  author: string = '';
  title: string = "Empty Title";
  chapterTitle: string = "No Chapter Title";
  description: string = "Empty Description";
  imageURL: string = '';
  novelURL: string = '';
  showLoader: boolean = false;

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.author = this.textSource.author;
    this.title = this.textSource.title;
    this.chapterTitle = this.textSource.chapterTitle;
    this.description = this.textSource.description;
    this.imageURL = this.textSource.image;
    this.novelURL = this.textSource.novelURL;
  }

  constructor(public dialog: MatDialog, private readonly textBlockService: TextblockService) {

  }

  openDialog(): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        author: this.author,
        description: this.description
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  async openChapterDialog(): Promise<void> {

    // Daten für die Übersicht aus dem Backend holen
      this.showLoaderOnSite();
      let chaptersDetails: Array<OverviewChapterDetails> = new Array<OverviewChapterDetails>();
      this.textBlockService.getNovelOverviewData(this.novelURL).subscribe(
        {
          next: (value) => {
            if(value) this.hideLoaderOnSite();
            value.chapterLinks.forEach((chapter)=>chaptersDetails.push(chapter));
            // Daten dem Dialog übergeben
            const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
              data: {
                chapters: chaptersDetails
              }
            });
            dialogRef.afterClosed().subscribe(result => {
              console.log('The dialog was closed');
              this.hideLoaderOnSite();
            });
          },
          error: (err) => console.error(err),
        }
    );
  }

  bookmarkChapter(): void {
    try {
      this.textBlockService.saveData({
        author: this.author,
        title: this.title,
        chapterTitle: this.chapterTitle,
        image: this.imageURL,
        novelURL: this.novelURL,
      });
    }
    catch {
      console.error("Couldnt Bookmark");
    }
  }
}
