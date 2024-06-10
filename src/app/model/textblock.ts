export class TextBlock {
    author: string;
    title: string;
    chapterTitle: string;
    description: string;
    image:string;

    constructor(author: string, title: string, chapterTitle: string, image: string,description: string){
        this.author=author;
        this.title=title;
        this.chapterTitle=chapterTitle;
        this.description=description;
        this.image=image;
    }
}