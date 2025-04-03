import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeTileComponent } from '../home-tile/home-tile.component';

@Component({
  selector: 'app-home-view',
  standalone: true,
  imports: [
    CommonModule,
    HomeTileComponent
  ],
  templateUrl: './home-view.component.html',
  styleUrl: './home-view.component.css',
})
export class HomeViewComponent {

}
