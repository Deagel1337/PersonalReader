import {Novel} from "./Novel";

export interface IBookmark {
  _id?: string;
  bookmarked: string[] | Novel[];
}
