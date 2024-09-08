import { Component, OnInit } from '@angular/core';
import { TextblockService } from '../textblock.service';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { TextBlock } from '../model/textblock';

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [
    MatListModule,
    CommonModule
  ],
  templateUrl: './text-bookmark.component.html',
  styleUrl: './text-bookmark.component.css'
})

export class TextBookmarkComponent implements OnInit{
  chapters: any[] = [];
  chapterUUIDs: { [key: string]: string } = {};
  constructor(public dialog: MatDialog,private textBlockService: TextblockService){}

  openOverviewDialog(novel: TextBlock): void{
    const dialogRef = this.dialog.open(TextBookmarkComponent,{
      data:{
        
      }
    })
  }
  createUUID(): `${string}-${string}-${string}-${string}-${string}` {
    return crypto.randomUUID();
  }

  deleteEntry(title: string): void {
    this.textBlockService.deleteChapterEntry(title);
    document.getElementById(this.chapterUUIDs[title])?.remove();
  }

  ngOnInit(): void {
    this.textBlockService.getTestChapters().subscribe({
      next: (data:any) =>{
        this.chapters = data;
      },
      error: (err) => {
        console.error(err)
      },
    });

    this.chapters.forEach((chapter) => {
      this.chapterUUIDs[chapter.title]=this.createUUID();
    });
  }

}
