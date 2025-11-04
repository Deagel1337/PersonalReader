import {Component, effect, Inject, OnInit} from '@angular/core';
import {
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { INovelChapter } from "../model/NovelChapter";
import { SortChaptersPipe } from "../sort-chapters.pipe";
import { SortingPreference } from "../sort-chapters.pipe";
import { Novel} from "../model/Novel";
import { NovelService } from "../services/novel.service";
import { StateService } from "../services/state.service";
import { MatProgressSpinnerModule }  from '@angular/material/progress-spinner';
@Component({
  selector: 'app-text-overview-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    RouterLink,
    CommonModule,
    SortChaptersPipe,
    MatProgressSpinnerModule
  ],
  templateUrl: './text-overview-dialog.component.html',
  styleUrl: './text-overview-dialog.component.css'
})
export class TextOverviewDialogComponent implements OnInit {
  public loader: boolean = true;
  novel: Novel | null = null;
  loadedChapters:  INovelChapter[] = [];
  hasError: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<TextOverviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      novelURL: string,
      isHotChapter: boolean
    },
    private novelService: NovelService,
    private stateService: StateService) {

    effect(()=>{
      if(!this.data.isHotChapter) {
        const novel = this.stateService.novelWithChapterInfo();

        if(novel) {
          this.loadedChapters = (novel.chapters as INovelChapter[]) || [];
          this.hasError = false;
          this.loadedChapters.sort((a: INovelChapter, b:INovelChapter): number => {
            if(a.chapterUrl != undefined && b.chapterUrl != undefined) {
              return a.chapterUrl.localeCompare(b.chapterUrl);
            }
            return 0;
          });
        }
        else {
          this.hasError = true;
        }
      }
    });
  }

  ngOnInit() {
    if(this.data.isHotChapter) {
      this.novelService.addNovel(this.data.novelURL, true).subscribe({
        next: (novel) => {
          this.loadedChapters = (novel.chapters as INovelChapter[]) || [];
          this.loader = false;
        },
        error: () => {
          this.loader = false;
          this.hasError = true;
        }
      });
    } else {
      this.novelService.getNovelWithChapterInfo(this.data.novelURL, false).subscribe({
        next: (novel) => {
          this.stateService.novelWithChapterInfo.set(novel);
          this.loader = false;
        },
        error: () => {
          this.loader = false;
          this.hasError = true;
        }
      });
    }
  }

  onNoClick(): void {
    this.stateService.novelWithChapterInfo.set(null)
    this.dialogRef.close();
  }

  protected readonly SortingPreference = SortingPreference;
}
