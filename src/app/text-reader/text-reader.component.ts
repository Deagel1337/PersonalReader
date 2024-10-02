import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-text-reader',
  standalone: true,
  imports: [],
  templateUrl: './text-reader.component.html',
  styleUrl: './text-reader.component.css'
})
export class TextReaderComponent {
  @Input("textContent") textContent: string[] = [];
  paragraphs: string[] = [];
  
  constructor() {
  }

  ngOnInit(): void {
    this.renderParagraphs();
  }
  
  *generateParagraphs(): Generator<string> {
    for (const element of this.textContent) {
      yield element;
    }
  }

  renderParagraphs(): void {
    const generator = this.generateParagraphs();
    let result = generator.next();
    
    while(!result.done && result.value !== undefined) {
      this.paragraphs.push(result.value);
      result = generator.next();
    }
    if(result.value !== undefined) {
      this.paragraphs.push("Nothing Received");
    }
  }
}
