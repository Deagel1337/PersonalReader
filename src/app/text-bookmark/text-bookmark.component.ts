import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-text-bookmark',
  standalone: true,
  imports: [],
  templateUrl: './text-bookmark.component.html',
  styleUrl: './text-bookmark.component.css'
})

export class TextBookmarkComponent implements OnInit{
  author: string = "";
  title: string = "";
  chapterTitle: string = "";

  constructor(private route: ActivatedRoute){}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.author = params['author'];
      this.title = params['title'];
      this.chapterTitle = params['chapterTitle'];
    })
  }

}
