import { Component } from '@angular/core';
import {MatProgressSpinner, MatProgressSpinnerModule} from "@angular/material/progress-spinner";

@Component({
  selector: 'app-custom-loader',
  standalone: true,
  imports: [
    MatProgressSpinner,
    MatProgressSpinnerModule
  ],
  templateUrl: './custom-loader.component.html',
  styleUrl: './custom-loader.component.css'
})
export class CustomLoaderComponent {

}
