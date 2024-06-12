export class TextBlock {
    author: string;
    title: string;
    chapterTitle: string;
    description: string;
    image:string;
    chapterContent: string;

    constructor(author: string, title: string, chapterTitle: string, image: string,description: string, chapterContent: string){
        this.author=author;
        this.title=title;
        this.chapterTitle=chapterTitle;
        this.description=description;
        this.image=image;
        this.chapterContent=chapterContent;
    }
}