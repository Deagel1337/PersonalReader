import {Component, OnInit, Inject, effect} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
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
  styleUrls: ['./text-dialog.component.scss']
})
export class TextDialogComponent implements OnInit {
  description: string[] = [];

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {
      novelDescription?: string[],
      novelURL?: string,
    },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(()=>{
      const description = this.scribbleHubCrawlerService.userSelectedNovel();
      if(description) {
        this.description = description.description;
      }
    });
  }

  ngOnInit(): void {
    if (this.data.novelDescription && this.data.novelDescription.length > 0) {
      this.description = this.data.novelDescription;
    } else if (this.data.novelURL) {
      this.scribbleHubCrawlerService.fetchAndSetUserSelectedNovel(this.data.novelURL);
    } else {
      console.error("Neither novel description nor novel URL provided.");
    }
  }
}
