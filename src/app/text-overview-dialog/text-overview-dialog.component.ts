import { Component, Inject } from '@angular/core';
import { MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { INovelChapter } from "../model/NovelChapter";
import { SortChaptersPipe } from "../sort-chapters.pipe";
import { SortingPreference } from "../sort-chapters.pipe";

@Component({
  selector: 'app-text-overview-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    CommonModule,
    SortChaptersPipe,
  ],
  templateUrl: './text-overview-dialog.component.html',
  styleUrl: './text-overview-dialog.component.css'
})
export class TextOverviewDialogComponent {
  public showLoader: boolean = true;
  constructor(
    public dialogRef: MatDialogRef<TextOverviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { novelId: string, chapters: INovelChapter[] }
  ) {
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  protected readonly SortingPreference = SortingPreference;
}
