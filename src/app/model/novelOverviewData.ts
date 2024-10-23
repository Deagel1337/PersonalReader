export type OverviewChapterDetails = {
    href: string,
    chapterText: string,
};

export type NovelOverview = {
  author: string,
  title: string,
  description: string,
  chapterLinks: [{
    href: string,
    chapterText: string,
  }]
}

export class NovelOverviewData {
    chapterObject: any;
    [x: string]: any;
    chapters: OverviewChapterDetails[];

    constructor(chapters:Array<OverviewChapterDetails>) {
        this.chapters = chapters;
    }
};
