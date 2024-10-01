import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-home-tile',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet
  ],
  templateUrl: './home-tile.component.html',
  styleUrl: './home-tile.component.css',

})
export class HomeTileComponent {
  @Input("title") title: string = "Not Set";
  @Input("link") link: string = "about:blank";
  @Input("linkToName") linkToName: string = "Linkname not set";
}
