import {Component, effect, OnInit} from '@angular/core';
import { TextblockService } from '../services/textblock.service';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import {TextBlock} from "../model/textblock";
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {IBookmark} from "../model/Bookmark";
import {Novel} from "../model/Novel";
import {INovelChapter} from "../model/NovelChapter";
import {RouterLink} from "@angular/router";
import {SortChaptersPipe, SortingPreference} from "../sort-chapters.pipe";

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    CustomLoaderComponent,
    RouterLink,
    SortChaptersPipe
  ],
  templateUrl: './text-bookmark.component.html',
  styleUrl: './text-bookmark.component.css'
})
// TO-DO: Diese Komponente soll noch in die TextNovelsComponent umbennant werden.
export class TextBookmarkComponent implements OnInit{
  novels: NovelOverview[] = [];
  novelUUIDs: { [key: string]: string } = {};
  showLoader: boolean = false;
  bookmarkedChapters: IBookmark[] = [];

  constructor(public dialog: MatDialog,private scribbleHubCrawlerService: ScribblehubCrawlerService){
    effect(()=>{
      const bookmarkedNovels = this.scribbleHubCrawlerService.bookmarkedNovels();
      if(bookmarkedNovels){
        this.bookmarkedChapters = bookmarkedNovels;
      }
    });
  }

  hideLoaderOnSite(): void {
    this.showLoader = false;
  }

  openOverviewDialog(novel: TextBlock): void{
    // const dialogRef = this.dialog.open(TextBookmarkComponent,{
    //   data:{

    //   }
    // })
  }

  showLoaderOnSite(): void {
    this.showLoader = true;
  }

  createUUID(): `${string}-${string}-${string}-${string}-${string}` {
    return crypto.randomUUID();
  }

  deleteEntry(novelId: string): void {
    this.scribbleHubCrawlerService.deleteBookmark(novelId);
  }

  ngOnInit(): void {
    this.scribbleHubCrawlerService.getBookmarkedNovels();
  }


  isNovelArray(arr: string[] | Novel[]): arr is Novel[] {
    return (arr as Novel[])[0].title !== undefined;
  }

  isINovelChapterArray(arr: string[] | INovelChapter[]): arr is INovelChapter[] {
    return (arr as INovelChapter[])[0]?.chapterTitle !== undefined;
  }

  async openChapterDialog(novel: Novel): Promise<void> {

    // Daten für die Übersicht aus dem Backend holen
    this.showLoaderOnSite();
    if(this.novels) this.hideLoaderOnSite();
    // Daten dem Dialog übergeben


    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        chapters: novel.chapters,
      }
    });

    dialogRef.afterClosed().subscribe(result => {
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

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  protected readonly SortingPreference = SortingPreference;
}
