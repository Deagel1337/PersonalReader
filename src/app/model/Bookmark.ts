import {Novel} from "./Novel";

class ObjectId {
}

export interface IBookmark {
  _id?: ObjectId;
  bookmarked: ObjectId[] | Novel[];
}
