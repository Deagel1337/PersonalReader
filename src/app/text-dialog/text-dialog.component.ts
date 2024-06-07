import { Component, Inject } from '@angular/core';
import {MatButtonModule } from '@angular/material/button';
import { MatDialogActions, 
  MatDialogClose, 
  MatDialogContent,
   MatDialogRef, 
   MatDialogTitle, 
   MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { DialogData } from '../text-preview-card/text-preview-card.component';

@Component({
  selector: 'app-text-dialog',
  templateUrl: './text-dialog.component.html',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule
  ],
})
export class TextDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
  ) {
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}

