export type OverviewChapterDetails = {
    href: string,
    chapterText: string,
};

export class NovelOverviewData {
    chapterObject: any;
    [x: string]: any;
    chapters: OverviewChapterDetails[];

    constructor(chapters:Array<OverviewChapterDetails>) {
        this.chapters = chapters;
    }
};
