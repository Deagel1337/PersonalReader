import { Injectable } from '@angular/core';
import { TextBlock } from './model/textblock';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TextblockService {
  ROOT_URL="http://127.0.0.1:3000";
  constructor(private httpClient:HttpClient) { 
  }

  public saveData(data: any) {
      this.httpClient.post(`${this.ROOT_URL}/save-test-bookmark`, data)
          .subscribe(response => {
              console.log('Data saved successfully', response);
          }, error => {
              console.error('Error saving data', error);
          });
  }

  public deleteChapterEntry(title: string) {
    const jsonBody = {title:title};
    const httpOptions = {
      body: jsonBody,
  };

  this.httpClient
  .request("DELETE",`${this.ROOT_URL}/delete-test-entry`,httpOptions)
  .subscribe(response=>{console.log(response)},error=>{console.error(error)});
  }

  public getTestChapters() {
    return this.httpClient.get<TextBlock>(`${this.ROOT_URL}/get-test-data`);
  }
  public getChapters() {
    return this.httpClient.get<TextBlock>(`${this.ROOT_URL}/scribblehub`);
  }
  public getTextBlocks() {
    let textBlocks: TextBlock[];
    
    textBlocks = [
      new TextBlock("Author1","Test","Somebody once told me!","example.jpg","Smash was the only true Shrek!","Paste here the whole shrek text",""),
      new TextBlock("Author2","Test2","Baby don't hurt me no more","./example.jpg","Get Rick Rolled MF","Paste here something",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
      new TextBlock("Author3","Tes3","Bravo 6 going dark","./example.jpg","Nobody expects the spanisch bravo 6 team","Rainbowsiege6 sucks",""),
    ],""

    return textBlocks;
  }
}
