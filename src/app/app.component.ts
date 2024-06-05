import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TextPreviewCardComponent } from './text-preview-card/text-preview-card.component';
import { ReaderToolbarComponent } from './reader-toolbar/reader-toolbar.component';
import { TextViewComponent } from './text-view/text-view.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    TextPreviewCardComponent,
    ReaderToolbarComponent,
    TextViewComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
}
