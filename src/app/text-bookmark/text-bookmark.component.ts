import {Component, effect, ElementRef, OnInit, ViewChild, Renderer2} from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import { ScribblehubCrawlerService } from "../services/scribblehub-crawler.service";
import { IBookmark } from "../model/Bookmark";
import { Novel } from "../model/Novel";
import { NovelCardComponent } from "../novel-card/novel-card.component";

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    CustomLoaderComponent,
    NovelCardComponent,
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

  @ViewChild('bookmarks',{static: false}) bookmarks!: ElementRef;
  isActiveBookmark: boolean = true;

  constructor(
    public dialog: MatDialog,
    private scribbleHubCrawlerService: ScribblehubCrawlerService,
    private renderer: Renderer2
  ){
    effect(()=>{
      const bookmarkedNovels = this.scribbleHubCrawlerService.bookmarkedNovels();
      if(bookmarkedNovels){
        this.bookmarkedChapters = bookmarkedNovels;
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
    this.scribbleHubCrawlerService.getBookmarkedNovels();
  }

  ngOnInit(): void {
    // Initial height setup
    if (this.bookmarks) {
      const content = this.bookmarks.nativeElement;
      const height = this.isActiveBookmark ? content.scrollHeight + 'px' : '0px';
      this.renderer.setStyle(content, 'height', height);
    }
    this.scribbleHubCrawlerService.getBookmarkedNovels();
  }

  isNovelArray(arr: string[] | Novel[]): arr is Novel[] {
    if((arr as Novel[])[0] !== undefined) {
      return (arr as Novel[])[0].title !== undefined;
    }
    return false;
  }

  openChapterDialog(novel: Novel): void {
    // Daten für die Übersicht aus dem Backend holen
    if(this.novels) this.hideLoaderOnSite();
    // Daten dem Dialog übergeben
    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        novelURL: novel.novelURL,
        novel: novel,
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
      this.hideLoaderOnSite();
    });
  }

  openDialog(novel:Novel): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {novelDescription: novel.description,}
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });
  }
}
