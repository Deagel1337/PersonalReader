import { HotChapter } from "../app/model/HotChapter";

export type ChapterDetails = [
    {
      chapterTitle:string,
      chapterUrl:string
    }
  ]

export type ChapterDetail = {
  chapterTitle: string,
  chapterUrl: string,
}

export type PaginatedHotChapters = {
  length: number;
  hotChapters: HotChapter[];
}
