import { Component, OnInit, Inject, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
import { NovelService } from "../services/novel.service";
import { StateService } from "../services/state.service";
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
  hasError: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      novelDescription?: string[],
      novelUrl?: string,
      isHotChapterDescription?: boolean,
      novelChapterUrl?: string
    },
    private novelService: NovelService,
    private stateService: StateService
  ) {
    effect(()=>{
      if(!this.data.isHotChapterDescription) {
        const novel = this.stateService.novelWithChapterInfo();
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
    if(this.data.isHotChapterDescription && this.data.novelUrl) {
      // Für Hot Chapters: Hole Novel-Info direkt
      this.novelService.addNovel(this.data.novelUrl, true).subscribe({
        next: (novel) => {
          this.description = novel.description ? novel.description : [];
          this.hasError = false;
        },
        error: () => this.hasError = true,
      });
    }
    else if(this.data.novelUrl) {
      // Für normale Novels: Hole Chapter-Info
      this.novelService.getNovelWithChapterInfo(this.data.novelUrl, false).subscribe({
        next: (novel) => {
          this.stateService.novelWithChapterInfo.set(novel);
        },
        error: () => this.hasError = true
      });
    }
  }
}
