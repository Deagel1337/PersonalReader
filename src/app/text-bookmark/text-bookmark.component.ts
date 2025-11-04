import {Component, effect, ElementRef, OnInit, ViewChild, Renderer2} from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { NovelService } from "../services/novel.service";
import { StateService } from "../services/state.service";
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
  styleUrl: './text-bookmark.component.css'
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
    private novelService: NovelService,
    private stateService: StateService,
    private renderer: Renderer2
  ){
    effect(()=>{
      if(this.novels.length <= 0) {
        this.hasError = this.stateService.hasErrorByBookmarking();
      }
      // Die markierten Novels werden geholt
      const bookmarkedNovels: IBookmark[] | null = this.stateService.bookmarkedNovels();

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
    this.novelService.deleteBookmark(novelId).subscribe(() => {
      this.getAllNovels();
      this.hideLoaderOnSite();
    });
  }

  addEntry(novelId:string) {
    this.showLoaderOnSite();
    this.novelService
      .bookmarkNovel(novelId)
      .subscribe((response) => {
        if(response.status === 201 || response.status === 200) {
          this.getBookmarkedNovels();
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
    this.getBookmarkedNovels();

    // Alle Novels werden geholt, auch die markierten
    this.getAllNovels();
  }

  getBookmarkedNovels(): void {
    this.novelService.getBookmarkedNovels().subscribe({
      next: (bookmarks: IBookmark[]) => {
        this.stateService.bookmarkedNovels.set(bookmarks);
      },
      error: (err) => {
        console.error('Error fetching bookmarked novels:', err);
        this.stateService.hasErrorByBookmarking.set(true);
      }
    });
  }

  getAllNovels(): void {
    // Da wir keine Novels direkt vom Service haben, filtern wir nur die bookmarkedNovels
    // oder laden alle Hot Chapters und extrahieren die Novels daraus
    this.novelService
      .getBookmarkedNovels()
      .subscribe((bookmarks) => {
        // Extrahiere alle Novels aus Bookmarks
        const allNovels: Novel[] = [];
        bookmarks.forEach(bookmark => {
          if (Array.isArray(bookmark.bookmarked)) {
            bookmark.bookmarked.forEach(item => {
              if (typeof item !== 'string') {
                allNovels.push(item);
              }
            });
          }
        });
        this.normalNovels = allNovels;
      });
  }

  isNovelArray(arr: string[] | Novel[]): arr is Novel[] {
    if((arr as Novel[])[0] !== undefined) {
      return (arr as Novel[])[0].title !== undefined;
    }
    return false;
  }

  openChapterDialog(novel: Novel): void {
    this.novelService.getNovelWithChapterInfo(novel.novelURL, false).subscribe({
      next: (novelData) => {
        this.stateService.userSelectedNovel.set(novelData);
      }
    });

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
      this.stateService.userSelectedNovel.set(null);
      this.stateService.hasErrorByBookmarking.set(false);
      this.hideLoaderOnSite();
    });
  }

  openDialog(novel:Novel): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {novelUrl: novel.novelURL,}
    });

    dialogRef.afterClosed().subscribe(() => {
      this.stateService.userSelectedNovel.set(null);
      this.stateService.hasErrorByBookmarking.set(false);
    });

  }
}
