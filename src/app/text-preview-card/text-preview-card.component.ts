import { Component, Input } from '@angular/core';
import { TextBlock } from '../model/textblock';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PreviewTextPipe } from '../preview-text.pipe';
import { RouterLink } from '@angular/router';
import {
  MatDialog,
  MatDialogActions
} from '@angular/material/dialog';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';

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
    RouterLink
  ],
  templateUrl: './text-preview-card.component.html',
  styleUrl: './text-preview-card.component.css'
})

export class TextPreviewCardComponent {
  @Input() textSource : TextBlock = new TextBlock("NULL","NULL","NULL","NULL","NULL","NULL");
  author: string = "";
  title: string = "Empty Title";
  chapterTitle: string = "No Chapter Title";
  description: string = "Empty Description";
  imageURL: string = "";
  
  constructor(public dialog: MatDialog) {
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {author: this.textSource.author, description: this.textSource.description},
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.author = result;
    });
  }
}