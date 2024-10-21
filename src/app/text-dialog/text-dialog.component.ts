import {Component, effect, Inject} from '@angular/core';
import {MatButtonModule } from '@angular/material/button';
import { MatDialogActions,
  MatDialogClose,
  MatDialogContent,
   MatDialogRef,
   MatDialogTitle,
   MAT_DIALOG_DATA, } from '@angular/material/dialog';
import { DialogData } from '../text-preview-card/text-preview-card.component';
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
  novelDescription: string[] = [];
  loader = true;

  constructor(
    public dialogRef: MatDialogRef<TextDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(()=> {
      const novel = this.scribbleHubCrawlerService.userSelectedNovel();
      if(novel) {
        this.novelDescription = novel.description;
        if(this.novelDescription) this.hideLoader()
      }
    });
  }

  ngOnInit(){
    this.scribbleHubCrawlerService.fetchAndSetUserSelectedNovel(this.data.novelURL);
  }



  onNoClick(): void {
    this.dialogRef.close();
  }

  hideLoader(): void {
      this.loader = false;
  }

  showLoader(): void {
    this.loader = true;
  }
}

