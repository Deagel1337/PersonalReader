export interface INovelChapter {
  _id?: string;
  novelId?: string;
  chapterTitle: string;
  chapterUrl: string;
  chapterContent?: string[];
  nextChapterURL?: string;
  prevChapterURL?: string;

}
