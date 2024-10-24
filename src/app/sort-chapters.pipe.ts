import {Pipe, PipeTransform} from '@angular/core';
import {INovelChapter} from "./model/NovelChapter";

export enum SortingPreference {
  ASCENDING=0,
  DESCENDING=1,
}

@Pipe({
  name: 'sortChapters',
  standalone: true
})
export class SortChaptersPipe implements PipeTransform {

  transform(novelChapters: INovelChapter[], preference: SortingPreference = SortingPreference.DESCENDING): INovelChapter[] {
    if(!novelChapters || undefined) return []

    return novelChapters.sort((a, b) => {
      const chapterNumberA = this.extractChapterNumber(a.chapterURL);
      const chapterNumberB = this.extractChapterNumber(b.chapterURL);

      if (preference === SortingPreference.ASCENDING) {
        return chapterNumberA - chapterNumberB;
      } else {
        return chapterNumberB - chapterNumberA;
      }
    });
  }


  private extractChapterNumber(url: string): number {
    if(!url) return 0;
    const match = url.match(/\/chapter\/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }
}
