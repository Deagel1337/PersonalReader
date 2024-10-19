export interface INovelChapter {
  _id?: string;
  novelId?: string;
  chapterTitle: string;
  chapterURL: string;
  chapterContent?: string[];
  nextChapterURL?: string;
  prevChapterURL?: string;

}
