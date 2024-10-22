import {Injectable, signal} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams, HttpResponse} from '@angular/common/http';
import { HotChapter} from "../model/HotChapter";
import {Novel} from "../model/Novel";
import {Observable} from "rxjs";
import {INovelChapter} from "../model/NovelChapter";
import {IBookmark} from "../model/Bookmark";

@Injectable({
  providedIn: 'root'
})
export class ScribblehubCrawlerService {
  ROOT_URL = 'http://localhost:3000/api';
  hotChaptersSignal = signal<HotChapter[] | null>(null);
  userSelectedNovel = signal<Novel | null>(null);
  novelWithChapterInfo = signal<Novel | null>(null);
  novelWithChapterContent = signal<INovelChapter | null>(null);
  bookmarkedNovels = signal<IBookmark[] | null>(null);

  readerComponentInfo = signal<{
    novelURL: string;
    chapterURL: string;
  } | null>(null);
  constructor(private readonly httpClient:HttpClient) { }

  public getHotChapters() {
    return this.httpClient.get<HotChapter[]>(`${this.ROOT_URL}/hot-chapters/all`)
  }

  public fetchAndSetHotChapters() {
    this.getHotChapters().subscribe({
      next: (hotChapters) => this.hotChaptersSignal.set(hotChapters),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching hot chapters')
    });
  }
  public addNovelToDatabase(novelUrl: string): Observable<Novel> {
    return this.httpClient.post<Novel>(`${this.ROOT_URL}/novels/add`, {
      novelUrl: novelUrl
    });
  }

  public fetchAndSetUserSelectedNovel(novelUrl: string) {
    this.addNovelToDatabase(novelUrl).subscribe({
      next: (novel => this.userSelectedNovel.set(novel)),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching user selected novel')
    });
  }

  public getNovelWithChapterInfo(novelUrl: string): Observable<Novel> {
    // Führe die GET-Anfrage aus und gib das Observable zurück
    return this.httpClient.put<Novel>(`${this.ROOT_URL}/novels/get-with-chapter-info`, {novelUrl:novelUrl});
  }

  public fetchAndSetNovelWitChapterInfo(novelUrl: string) {
    this.getNovelWithChapterInfo(novelUrl).subscribe({
      next: (novel) => this.novelWithChapterInfo.set(novel),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching user novel with chpater info')
    })
  }

  public getChapterContent(chapterURL: string, novelId: string): Observable<INovelChapter> {
    const encodedChapterURL = encodeURIComponent(chapterURL);
    return this.httpClient.get<INovelChapter>(`${this.ROOT_URL}/novel-chapters/chapter-with-content/${novelId}?chapterURL=${encodedChapterURL}`);
  }

  public getFetchNovelWithChapterContent(chapterURL: string, novelId: string) {
    this.getChapterContent(chapterURL, novelId).subscribe({
      next: (novelWithChapterContent) => this.novelWithChapterContent.set(novelWithChapterContent),
      error: (error) => {
        console.error(error)
      },
      complete:() => console.log('Completed fetching novel with chapter content')
    })
  }

  public getBookmarkedNovels() {
    this.httpClient.get<IBookmark[]>(`${this.ROOT_URL}/bookmarks/all`).subscribe({
      next: (bookmarkedNovels) => this.bookmarkedNovels.set(bookmarkedNovels),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching bookmarked novels')
    })
  }

  public deleteBookmark(novelId: string) {
    this.httpClient.delete(`${this.ROOT_URL}/bookmarks/delete/${novelId}`).subscribe({
      next: () => {
        this.getBookmarkedNovels();
      },
      error: (error) => {console.error(error)},
      complete: () => console.log('Completed deleting bookmark')
    })
  }

  public bookmarkNovel(novelURL: string) {
    return this.httpClient.post<IBookmark[]>(
      `${this.ROOT_URL}/bookmarks/add`,
      { novelURL: novelURL },
      { observe: 'response' });
  }

  public setBookmarkNovel(novelURL: string) {
    this.bookmarkNovel(novelURL).subscribe({
      next: (response: HttpResponse<IBookmark[]>) => {
        const statusCode = response.status;
        if (statusCode === 200) {
          alert("Bookmark list retrieved successfully!");
        } else if (statusCode === 201) {
          alert("Novel bookmarked successfully!");
        }
        this.bookmarkedNovels.set(response.body || []);
      },
      error: (error) => {
        alert("Bookmarking failed!");
        console.error(error);
      },
      complete: () => {
        console.log("Bookmark addition process completed");
      },
    });
  }
}
