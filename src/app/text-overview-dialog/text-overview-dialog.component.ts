import {Component, effect, Inject} from '@angular/core';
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
import {Novel} from "../model/Novel";
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {CustomLoaderComponent} from "../custom-loader/custom-loader.component";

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
    CustomLoaderComponent,
  ],
  templateUrl: './text-overview-dialog.component.html',
  styleUrl: './text-overview-dialog.component.css'
})
export class TextOverviewDialogComponent {
  public loader: boolean = true;
  novel: Novel | null = null;
  loadedChapters: INovelChapter[] = [];

  constructor(
    public dialogRef: MatDialogRef<TextOverviewDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { novelURL: string },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(() => {
      const novel = this.scribbleHubCrawlerService.novelWithChapterInfo();
      if(novel) {
        this.novel = novel;
        this.loadedChapters = this.novel.chapters as INovelChapter[];
        this.hideLoader()
      }
    })
  }

  ngOnInit() {
    console.log(this.data)
    this.scribbleHubCrawlerService.fetchAndSetNovelWitChapterInfo(this.data.novelURL || "");
    if(this.novel) this.hideLoader();

  }

  showLoader() {
    this.loader = true;
  }

  hideLoader() {
    this.loader = false;
  }

  onNoClick(): void {
    this.scribbleHubCrawlerService.userSelectedNovel.set(null)
    this.dialogRef.close();
  }

  protected readonly SortingPreference = SortingPreference;
}
