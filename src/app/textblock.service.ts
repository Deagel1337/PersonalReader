import { Injectable } from '@angular/core';
import { TextBlock } from './model/textblock';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NovelOverview } from './model/novelOverviewData';

// Test

@Injectable({
  providedIn: 'root'
})

export class TextblockService {
<<<<<<< Updated upstream
  ROOT_URL="http://127.0.0.1:3000/api/v1";
  constructor(private readonly httpClient:HttpClient) {
=======
  ROOT_URL = "http://127.0.0.1:3000/api/v1";

  constructor(private httpClient:HttpClient) {
>>>>>>> Stashed changes
  }

  public getNovelOverviewData(novelOverviewLink: string): Observable<NovelOverview> {
    const headers = new HttpHeaders()
    .set('href', novelOverviewLink);

    return this.httpClient.get<NovelOverview>(`${this.ROOT_URL}/novels/get-novel-chapters`,{headers});
  }

  public saveData(data: any) {
    this.httpClient.post(`${this.ROOT_URL}/save-test-bookmark`, data)
    .subscribe(response => {
        console.log('Data saved successfully', response);
    });
  }

  public deleteChapterEntry(title: string) {
    const jsonBody = {title:title};
    const httpOptions = {
      body: jsonBody,
    };

    this.httpClient
    .request("DELETE",`${this.ROOT_URL}/delete-test-entry`,httpOptions)
    .subscribe(response=>{console.log(response)});
  }

  public getTestChapters() {
    return this.httpClient.get<TextBlock>(`${this.ROOT_URL}/test-data`);
  }

  public getBookMarkNovels() {
    return this.httpClient.get<Array<NovelOverview>>(`${this.ROOT_URL}/bookmark/get-novel`);
  }

  public addBookMarkNovel() {
    return this.httpClient.get<string>(`${this.ROOT_URL}/bookmark/add-novel`);
  }

  public deleteBookMarkNovel(title: string) {
    const params = new HttpParams({
      fromString:"title=title"
    })

    return this.httpClient.delete<string>(
      `${this.ROOT_URL}/bookmark/delete-novel`,
      {
          params: new HttpParams().set('title', title)
      }
  );
  }

  public getChapters() {
    const headers = new HttpHeaders()
    .set('href', 'https://scribblehub.com/');

    return this.httpClient.get<TextBlock>(`${this.ROOT_URL}/chapters`,{ headers });
  }

  // Test Funktion fürs Entwicklen
  // TO-DO: Muss noch entfernt werden oder anders gelöst werden.
  // Ich muss da noch etwas implementieren, dass die Wartezeit angibt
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
    ]

    return textBlocks;
  }
}
