import {Component, effect, Inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {CustomLoaderComponent} from "../custom-loader/custom-loader.component";
import {ScribblehubCrawlerService} from "../services/scribblehub-crawler.service";

@Component({
  selector: 'app-success-notification-modal',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton,
    CustomLoaderComponent
  ],
  templateUrl: './success-notification-modal.component.html',
  styleUrl: './success-notification-modal.component.css'
})
export class SuccessNotificationModalComponent {
  showLoader: boolean = false;
  showError: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<SuccessNotificationModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { novelTitle: string },
    private scribbleHubCrawlerService: ScribblehubCrawlerService
  ) {
    effect(() => {
      this.showLoader = !this.scribbleHubCrawlerService.hasSuccessfullyBookmarked();
      this.showError = this.scribbleHubCrawlerService.hasErrorByBookmarking();

      if(this.showError) {
        this.showLoader = false;
      }
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
