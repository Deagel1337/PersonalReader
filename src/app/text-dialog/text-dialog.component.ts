import { Component, OnInit, Inject, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-text-dialog',
  templateUrl: './text-dialog.component.html',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatButtonModule,
    CommonModule,
    MatProgressSpinnerModule
  ],
  styleUrls: ['./text-dialog.component.scss']
})
export class TextDialogComponent implements OnInit {
  description: string[] = [];

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      novelDescription?: string[],
      novelURL?: string,
      isHotChapterDescription?: boolean,
    },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(()=>{
      if(this.data.isHotChapterDescription) {
        const description = this.scribbleHubCrawlerService.userSelectedNovel();
        if(description) {
          this.description = description.description;
        }
      }
    });
  }

  ngOnInit(): void {
    if (this.data.novelDescription && this.data.novelDescription.length > 0) {
      this.description = this.data.novelDescription;
    } else if (this.data.novelURL) {
      this.scribbleHubCrawlerService.fetchAndSetUserSelectedNovel(this.data.novelURL,this.data.isHotChapterDescription || false);
    } else {
      console.error("Neither novel description nor novel URL provided.");
    }
  }
}
