import { Component, OnInit, Inject, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
import {ScribblehubCrawlerService, TempHotChapterInfo} from "../services/scribblehub-crawler.service";
import {CommonModule} from "@angular/common";
import {Observable} from "rxjs";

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
  hasError: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      novelDescription?: string[],
      novelUrl?: string,
      isHotChapterDescription?: boolean,
      novelChapterUrl?: string
    },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(()=>{
      if(!this.data.isHotChapterDescription) {
        const novel = this.scribbleHubCrawlerService.novelWithChapterInfo();
        if(novel) {
          this.description = novel.description || [];
          this.hasError = false;
        } else {
          this.hasError = true;
        }
      }
    });
  }

  ngOnInit(): void {
    if(this.data.isHotChapterDescription) {
      const tempHotChapterInfo: Observable<TempHotChapterInfo> = this.scribbleHubCrawlerService.getTempHotChapterInfo(this.data.novelUrl ? this.data.novelUrl : "");

      tempHotChapterInfo.subscribe({
        next: (info) => {
          this.description = info.description ? info.description : [];
          this.hasError = false;
        },
        error: () => this.hasError = true,
      });
    }
    else {
      this.scribbleHubCrawlerService.fetchAndSetNovelWitChapterInfo(this.data.novelUrl ? this.data.novelUrl : "", false);
    }
  }
}
