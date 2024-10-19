import { Component, OnInit } from '@angular/core';
import { TextblockService } from '../services/textblock.service';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { NovelOverview } from '../model/novelOverviewData';
import { TextOverviewDialogComponent } from '../text-overview-dialog/text-overview-dialog.component';
import { CustomLoaderComponent } from "../custom-loader/custom-loader.component";
import { TextDialogComponent } from '../text-dialog/text-dialog.component';
import {TextBlock} from "../model/textblock";

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule,
    CustomLoaderComponent
],
  templateUrl: './text-bookmark.component.html',
  styleUrl: './text-bookmark.component.css'
})
// TO-DO: Diese Komponente soll noch in die TextNovelsComponent umbennant werden.
export class TextBookmarkComponent implements OnInit{
  novels: NovelOverview[] = [];
  novelUUIDs: { [key: string]: string } = {};
  showLoader: boolean = false;

  constructor(public dialog: MatDialog,private textBlockService: TextblockService){}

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

  deleteEntry(title: string): void {
    this.textBlockService.deleteBookMarkNovel(title).subscribe({
      next: (value) => console.log(value),
      error: (err) => console.error(err)
    });
    document.getElementById(this.novelUUIDs[title])?.remove();
  }

  ngOnInit(): void {
    this.textBlockService.getBookMarkNovels().subscribe({
      next: (data: NovelOverview[]) =>{
        this.novels = data;
      },
      error: (err) => {
        console.error(err)
      },
    });
    this.novels.forEach((novel) => {
      this.novelUUIDs[novel.title]=this.createUUID();
    });
  }


  async openChapterDialog(novel: NovelOverview): Promise<void> {

    // Daten für die Übersicht aus dem Backend holen
    this.showLoaderOnSite();
    if(this.novels) this.hideLoaderOnSite();
    // Daten dem Dialog übergeben


    const dialogRef = this.dialog.open(TextOverviewDialogComponent, {
      data: {
        chapters: novel.chapterLinks,
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.hideLoaderOnSite();
    });
  }

  openDialog(novel:NovelOverview): void {
    const dialogRef = this.dialog.open(TextDialogComponent, {
      data: {
        author: novel.author,
        description: novel.description
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }
}
