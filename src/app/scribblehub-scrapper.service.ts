import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChapterContent } from './model/chapterContent';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ScribblehubScrapperService {
  ROOT_URL="http://127.0.0.1:3000/api/v1";
  constructor(private httpClient:HttpClient) { }

  public async yoinkChapterContent(href: string): Promise<Array<ChapterContent>> {
    const httpOptions = { href };

  // Use firstValueFrom to convert the observable to a promise
    const response = await firstValueFrom(this.httpClient.post<Array<ChapterContent>>(`${this.ROOT_URL}/chapters/add-chapter`, httpOptions));
  
    console.log(response[0]);
    return response;
  }
}
