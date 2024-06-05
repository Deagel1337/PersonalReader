export class TextBlock {

    textBlockId: number;
    author: string;
    text: string;

    constructor(textBlockId: number, author: string, text: string){
        this.textBlockId=textBlockId;
        this.author=author;
        this.text=text;
    }
}