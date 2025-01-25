import {INovelChapter} from "./NovelChapter";

export interface Novel {
  _id?: string;
  title: string;
  novelURL: string;
  author: string;
  description: string[],
  chapters: string[] | INovelChapter[],
  imageUrl?: string;
  createdAt?: Date;
}
