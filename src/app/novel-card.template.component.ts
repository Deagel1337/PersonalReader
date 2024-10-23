import {Component, Input, OnInit, TemplateRef} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import {Novel} from "./model/Novel";
import {MatCard, MatCardActions, MatCardImage} from "@angular/material/card";


// Versuch Templates zu nutzen
@Component({
  selector: 'novel-card',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    MatCard,
    MatCardImage,
    MatCardActions
  ],
  template: `
    <mat-card class="novel-card" appearance="raised">
      <ng-container [ngTemplateOutlet]="defaultImage" [ngTemplateOutletContext]="{novel:novel}"/>
      <ng-template #defaultImage>
        <img mat-card-image class="novel-image" [src]="novel.imageUrl" alt="Novel">
      </ng-template>
      <ng-container [ngTemplateOutlet]=" contentTemplate || defaultContent" [ngTemplateOutletContext]="" />
      <ng-template #defaultContent>
        <button class="custom-button">1</button>
        <button class="custom-button">2</button>
        <button class="custom-button">3</button>
      </ng-template>
      <ng-container [ngTemplateOutlet]="actionTemplate || defaultActions" />
      <ng-template #defaultActions>
        <mat-card-actions class="novel-actions">
          <ng-content/>
        </mat-card-actions>
      </ng-template>
    </mat-card>
  `,
  styleUrls: ['novel-card/novel-card.component.css'] // Corrected: styleUrl -> styleUrls
})
export class NovelCardTemplate implements OnInit {
  @Input() contentTemplate!: TemplateRef<Novel>; // Ensuring correct typing
  @Input() actionTemplate!: TemplateRef<any>;
  constructor() {}

  ngOnInit(): void {}
}
