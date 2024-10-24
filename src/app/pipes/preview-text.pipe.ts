import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'previewText',
  standalone: true
})
export class PreviewTextPipe implements PipeTransform {

  transform(text: string, lengthLimit:number): string {
    if (text.length > lengthLimit){
      return text.slice(0,lengthLimit)+"...";
    }
    return text;
  }

}
