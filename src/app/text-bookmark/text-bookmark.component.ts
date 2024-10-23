import {Component, effect, ElementRef, OnInit, ViewChild, Renderer2} from '@angular/core';
import { MatListModule } from '@angular/material/list';
import {CommonModule, NgOptimizedImage} from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {IBookmark} from "../model/Bookmark";
import {Novel} from "../model/Novel";
import {RouterLink} from "@angular/router";
import {NovelCardComponent} from "../novel-card/novel-card.component";
import {MatButton} from "@angular/material/button";

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    CustomLoaderComponent,
    RouterLink,
    NgOptimizedImage,
    NovelCardComponent,
    MatButton,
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
  isActiveBookmark: boolean = false;

  constructor(
    public dialog: MatDialog,
    private scribbleHubCrawlerService: ScribblehubCrawlerService,
    private renderer: Renderer2
  ){
    effect(()=>{
      const bookmarkedNovels = this.scribbleHubCrawlerService.bookmarkedNovels();

      if(bookmarkedNovels){
        this.bookmarkedChapters = bookmarkedNovels;
        this.hideLoaderOnSite()
      }
    });
  }

  toggleBookmarks() {
    this.isActiveBookmark = !this.isActiveBookmark;
    const content = this.bookmarks.nativeElement;

    if (this.isActiveBookmark) {
      // Klasse "expanded" anwenden und "collapsed" entfernen
      this.renderer.removeClass(content, 'collapsed');
      this.renderer.addClass(content, 'expanded');

      // Höhe auf die tatsächliche scrollHeight setzen
      this.renderer.setStyle(content, 'height', content.scrollHeight + 'px');
    } else {
      // Klasse "collapsed" anwenden und "expanded" entfernen
      this.renderer.removeClass(content, 'expanded');
      this.renderer.addClass(content, 'collapsed');

      // Höhe auf 0px setzen, um das Element zu verstecken
      this.renderer.setStyle(content, 'height', '0px');
    }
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
    return (arr as Novel[])[0].title !== undefined;
  }

  openChapterDialog(novel: Novel): void {

    // Daten für die Übersicht aus dem Backend holen
    if(this.novels) this.hideLoaderOnSite();
    // Daten dem Dialog übergeben
    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        novelURL: novel.novelURL,
      }
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
      this.hideLoaderOnSite();
    });
  }

  openDialog(novel:Novel): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        novelURL: novel.novelURL
      },
    });

    dialogRef.afterClosed().subscribe(() => {
      console.log('The dialog was closed');
    });
  }

}
