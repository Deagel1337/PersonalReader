import { Injectable } from '@angular/core';
import { TextBlock } from './model/textblock';

@Injectable({
  providedIn: 'root'
})

export class TextblockService {

  constructor() { }

  public getTextBlocks() {
    let textBlocks: TextBlock[];
    
    textBlocks = [
      new TextBlock(1,"Test","Somebody once told me!"),
      new TextBlock(2,"Test2","Baby don't hurt me no more"),
      new TextBlock(3,"Tes3","Bravo 6 going dark"),
    ]

    return textBlocks;
  }
}
