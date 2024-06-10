import { Injectable } from '@angular/core';
import { TextBlock } from './model/textblock';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TextblockService {
  ROOT_URL="http://127.0.0.1:3000";
  constructor(private httpClient:HttpClient) { 
  }

  public getChapters() {
    return this.httpClient.get<TextBlock>(`${this.ROOT_URL}/scribblehub`);
  }
  public getTextBlocks() {
    let textBlocks: TextBlock[];
    
    textBlocks = [
      new TextBlock("Author1","Test","Somebody once told me!","","Smash was the only true Shrek!"),
      new TextBlock("Author2","Test2","Baby don't hurt me no more","","Get Rick Rolled MF"),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","","Nobody expects the spanisch bravo 6 team"),
    ]

    return textBlocks;
  }
}
