import {Component, effect, Inject} from '@angular/core';
import {MatButtonModule } from '@angular/material/button';
import { MatDialogActions,
  MatDialogClose,
  MatDialogContent,
 MatDialogRef,
 MatDialogTitle,
 MAT_DIALOG_DATA, } from '@angular/material/dialog';
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";
import {CustomLoaderComponent} from "../custom-loader/custom-loader.component";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-text-dialog',
  templateUrl: './text-dialog.component.html',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    CustomLoaderComponent,
    CommonModule,

  ],
})
export class TextDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public novelDescription: string[],
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
}

