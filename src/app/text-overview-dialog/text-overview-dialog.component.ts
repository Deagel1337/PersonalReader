import { Component, Inject } from '@angular/core';
import {MatButtonModule } from '@angular/material/button';
import { MatDialogActions, 
  MatDialogClose, 
  MatDialogContent,
  MatDialogRef, 
  MatDialogTitle, 
  MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { OverviewChapterDetails } from '../model/novelOverviewData';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-text-overview-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    CommonModule],
  templateUrl: './text-overview-dialog.component.html',
  styleUrl: './text-overview-dialog.component.css'
})
export class TextOverviewDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<TextOverviewDialogComponent>, 
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    console.log(data.chapters)
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}
