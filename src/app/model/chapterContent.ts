export class ChapterContent {
    public chapterContent: string[] = [];
    public prevLink: string = ""
    public nextLink: string = "";

    constructor(chapterContent: string[], prevLink: string, nextLink: string){
        this.chapterContent = chapterContent;
        this.prevLink = prevLink;
        this.nextLink = nextLink; 
    }
}