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
      novelURL?: string,
      isHotChapterDescription?: boolean,
      novelChapterUrl?: string
    },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(()=>{
      // TODO: Die neue Funktion, um die temporären Beschreibungen und aktuelle Kapitel zu holen
      // Auch bei dem anderen Modal implementer
      // if(this.data.isHotChapterDescription) {
      //   const description = this.scribbleHubCrawlerService.userSelectedNovel();
      //   if(description) {
      //     this.description = description.description;
      //   }
      // }

    });
  }

  ngOnInit(): void {
    const tempHotChapterInfo: Observable<TempHotChapterInfo> = this.scribbleHubCrawlerService.getTempHotChapterInfo(this.data.novelURL ? this.data.novelURL : "");
    tempHotChapterInfo.subscribe({
      next: (info) => {
        this.description = info.description ? info.description : [];
      },
      error: (error) => this.hasError = true,
    });
  }
}
