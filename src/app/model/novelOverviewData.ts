export type OverviewChapterDetails = {
    chapterTitle: string,
    chapterLink: string,
};

export class NovelOverviewData {
    chapterObject: any;
    [x: string]: any;
    chapters: OverviewChapterDetails[];

    constructor(chapters:Array<OverviewChapterDetails>) {
        this.chapters = chapters;
    }
};