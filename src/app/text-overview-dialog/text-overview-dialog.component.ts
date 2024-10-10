import { Component, Inject } from '@angular/core';
import {MatButtonModule } from '@angular/material/button';
import { MatDialogActions, 
  MatDialogClose, 
  MatDialogContent,
  MatDialogRef, 
  MatDialogTitle, 
  MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-text-overview-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    CommonModule,
  ],
  templateUrl: './text-overview-dialog.component.html',
  styleUrl: './text-overview-dialog.component.css'
})
export class TextOverviewDialogComponent {
  showLoader: boolean = true;

  constructor(
    public dialogRef: MatDialogRef<TextOverviewDialogComponent>, 
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    if(data) {
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
