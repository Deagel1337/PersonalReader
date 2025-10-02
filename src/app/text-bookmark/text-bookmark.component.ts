import {Component, effect, ElementRef, OnInit, ViewChild, Renderer2} from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";
import { IBookmark } from "../model/Bookmark";
import { Novel } from "../model/Novel";
import { NovelCardComponent } from "../novel-card/novel-card.component";
import { MatTabsModule } from "@angular/material/tabs";

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    NovelCardComponent,
    MatTabsModule
  ],
  templateUrl: './text-bookmark.component.html',
  styleUrl: './text-bookmark.component.css',
  providers: [ScribblehubCrawlerService]
})
// TO-DO: Diese Komponente soll noch in die TextNovelsComponent umbenannt werden.
export class TextBookmarkComponent implements OnInit{
  novels: NovelOverview[] = [];
  showLoader: boolean = true;
  bookmarkedChapters: IBookmark[] = [];
  normalNovels: Novel[] = [];

  @ViewChild('bookmarks',{static: false}) bookmarks!: ElementRef;
  isActiveBookmark: boolean = true;
  hasError: boolean = false;

  constructor(
    public dialog: MatDialog,
    private scribbleHubCrawlerService: ScribblehubCrawlerService,
    private renderer: Renderer2
  ){
    effect(()=>{
      if(this.novels.length <= 0) {
        this.hasError = this.scribbleHubCrawlerService.hasErrorByBookmarking();
      }
      // Die markierten Novels werden geholt
      const bookmarkedNovels: IBookmark[] | null = this.scribbleHubCrawlerService.bookmarkedNovels();

      if(bookmarkedNovels){
        this.bookmarkedChapters = bookmarkedNovels;

        this.normalNovels = this.normalNovels.filter((novel: Novel) => {
            return !this.bookmarkedChapters[0]?.bookmarked
              .some((bookmark: Novel | string) =>
                typeof bookmark !== 'string' ? bookmark._id === novel._id : false);
        });

        this.hideLoaderOnSite();
      } else if(bookmarkedNovels !== null) {
          this.hideLoaderOnSite();
      }
    });
  }


  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }

  deleteEntry(novelId: string): void {
    this.showLoaderOnSite();
    this.scribbleHubCrawlerService.deleteBookmark(novelId);
    window.location.reload();
  }

  addEntry(novelId:string) {
    this.showLoaderOnSite();
    this.scribbleHubCrawlerService
      .bookmarkNovel(novelId)
      .subscribe((response) => {
        if(response.status === 201 || response.status === 200) {
          this.scribbleHubCrawlerService.getBookmarkedNovels();
          this.getAllNovels();
        }
      });
  }

  ngOnInit(): void {
    // Initial height setup
    if (this.bookmarks) {
      const content = this.bookmarks.nativeElement;
      const height = this.isActiveBookmark ? content.scrollHeight + 'px' : '0px';
      this.renderer.setStyle(content, 'height', height);
    }
    this.scribbleHubCrawlerService.getBookmarkedNovels();

    // Alle Novels werden geholt, auch die markierten
    this.getAllNovels();
  }

  getAllNovels(): void {
    this.scribbleHubCrawlerService
      .getNovels()
      .subscribe((novels: Novel[]) => {
        this.normalNovels = novels.filter((novel: Novel) => {
          return !this.bookmarkedChapters[0]?.bookmarked
            .some((bookmark: Novel | string) =>
              typeof bookmark !== 'string' ? bookmark._id === novel._id : false);
        });
      });
  }

  isNovelArray(arr: string[] | Novel[]): arr is Novel[] {
    if((arr as Novel[])[0] !== undefined) {
      return (arr as Novel[])[0].title !== undefined;
    }
    return false;
  }

  openChapterDialog(novel: Novel): void {
    this.scribbleHubCrawlerService.fetchAndSetUserSelectedNovel(novel.novelURL, false);

    // Daten für die Übersicht aus dem Backend holen
    if(this.novels) this.hideLoaderOnSite();
    // Daten dem Dialog übergeben
    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        novelURL: novel.novelURL,
        isHotChapter: false,
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      this.scribbleHubCrawlerService.userSelectedNovel.set(null);
      this.scribbleHubCrawlerService.hasErrorByBookmarking.set(false);
      this.hideLoaderOnSite();
    });
  }

  openDialog(novel:Novel): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {novelUrl: novel.novelURL,}
    });

    dialogRef.afterClosed().subscribe(() => {
      this.scribbleHubCrawlerService.userSelectedNovel.set(null);
      this.scribbleHubCrawlerService.hasErrorByBookmarking.set(false);
    });
  }

  bookmarkNovel(novelURL: string): void {

  }

  deleteNovel(novelURL: string): void {

  }
}
