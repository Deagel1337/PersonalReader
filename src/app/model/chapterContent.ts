export class ChapterContent {
    public chapterContent: string[] = [];
    public prevLink: string = ""
    public nextLink: string = "";
    public chapterTitle: string ="";
    constructor(chapterContent: string[], prevLink: string, nextLink: string, chapterTitle: string){
        this.chapterContent = chapterContent;
        this.prevLink = prevLink;
        this.nextLink = nextLink;
        this.chapterTitle = chapterTitle;
    }
}
