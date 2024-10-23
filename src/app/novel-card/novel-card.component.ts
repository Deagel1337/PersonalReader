import {Component, Input} from '@angular/core';
import {Novel} from "../model/Novel";
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardMdImage
} from "@angular/material/card";

@Component({
  selector: 'app-novel-card',
  standalone: true,
  imports: [
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardActions,
    MatCardImage,
    MatCardMdImage
  ],
  templateUrl: './novel-card.component.html',
  styleUrl: './novel-card.component.css',
})
export class NovelCardComponent {
  @Input() novel: Novel = {
    author: "",
    chapters: [],
    description: [],
    novelURL: "",
    title: ""
  };

  @Input() buttonFunctions: {
    openDialog: (novel: Novel) => void,
    openChapterDialog: (novel: Novel) => void,
    deleteEntry: (novelId: string) => void
  } = {
    openDialog: (novel: Novel) => {  },
    openChapterDialog: () => { },
    deleteEntry: () => { }
  };
}
