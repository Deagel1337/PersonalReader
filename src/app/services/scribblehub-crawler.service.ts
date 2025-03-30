import {Injectable, signal} from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import { HotChapter} from "../model/HotChapter";
import {Novel} from "../model/Novel";
import {Observable} from "rxjs";
import {INovelChapter} from "../model/NovelChapter";
import {IBookmark} from "../model/Bookmark";
import { environment } from '../../../environments/environment';
import {PaginatedHotChapters} from "../../common/types";

export type TempHotChapterInfo = {
  novelUrl: string;
  description?: string[],
  chapters?: INovelChapter[],

}

@Injectable({
  providedIn: 'root'
})
export class ScribblehubCrawlerService {
  ROOT_URL = environment.apiUrl;
  hotChaptersSignal = signal<HotChapter[] | null>(null);
  userSelectedNovel = signal<Novel | null>(null);
  novelWithChapterInfo = signal<Novel | null>(null);
  novelWithChapterContent = signal<INovelChapter | null>(null);
  bookmarkedNovels = signal<IBookmark[] | null>(null);
  hasSuccessfullyBookmarked = signal<boolean>(false);
  hasErrorByBookmarking = signal<boolean>(false);
  scribblehubWebCrawlerError = signal<Error | null>(null);

  constructor(private readonly httpClient:HttpClient) { }

  public getHotChapters() {
    return this.httpClient.get<HotChapter[]>(`${this.ROOT_URL}/hot-chapters/all`);
  }

  public fetchAndSetHotChapters() {
    this.getHotChapters().subscribe({
      next: (hotChapters) => this.hotChaptersSignal.set(hotChapters),
      error: (error: Error) => this.scribblehubWebCrawlerError.set(error),
      complete: () => console.log('Completed fetching hot chapters')
    });
  }

  public addNovelToDatabase(novelUrl: string, isHotChapter: Boolean): Observable<Novel> {
    return this.httpClient.post<Novel>(`${this.ROOT_URL}/novels/add`, {
      novelUrl: novelUrl,
      isHotChapter: isHotChapter
    });
  }

  public fetchAndSetUserSelectedNovel(novelUrl: string, isHotChapter: boolean) {
    this.addNovelToDatabase(novelUrl, isHotChapter).subscribe({
      next: (novel => {
        this.userSelectedNovel.set(novel);
      }),
      error: () => {
        this.hasSuccessfullyBookmarked.set(false);
        this.hasErrorByBookmarking.set(true);
      },
      complete: () => console.log('Completed fetching user selected novel')
    });
  }

  public getTempHotChapterInfo(novelUrl: String) {
    return this.httpClient.get<TempHotChapterInfo>(`${this.ROOT_URL}/hot-chapters/temp-info?novelUrl=${novelUrl}`);
  }

  public getNovelWithChapterInfo(novelUrl: string, isHotChapter: boolean): Observable<Novel> {
    // Führe die GET-Anfrage aus und gib das Observable zurück
    return this.httpClient.put<Novel>(`${this.ROOT_URL}/novels/get-with-chapter-info`, {novelUrl:novelUrl, isHotChapter: isHotChapter});
  }

  public fetchAndSetNovelWitChapterInfo(novelUrl: string, isHotChapter: boolean) {
    this.getNovelWithChapterInfo(novelUrl, isHotChapter).subscribe({
      next: (novel) => this.novelWithChapterInfo.set(novel),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching user novel with chpater info')
    });
  }

  public getChapterContent(chapterURL: string, novelUrl: string): Observable<INovelChapter> {
    const encodedChapterURL = encodeURIComponent(chapterURL);
    return this.httpClient.get<INovelChapter>(`${this.ROOT_URL}/novel-chapters/chapter-with-content?novelUrl=${novelUrl}&chapterURL=${encodedChapterURL}`);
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
    this.httpClient.get<IBookmark[]>(`${this.ROOT_URL}/bookmarks/all`)
      .subscribe({
      next: (bookmarkedNovels) => this.bookmarkedNovels.set(bookmarkedNovels),
      error: (error) => console.error(error),
      complete: () => console.log(`Completed fetching bookmarked novels`)
    })
  }

  public deleteBookmark(novelId: string) {
    this.httpClient.delete(`${this.ROOT_URL}/bookmarks/delete/${novelId}`)
      .subscribe({
      next: () => {
        this.getBookmarkedNovels();
        this.hasErrorByBookmarking.set(false);
      },
      error: () => {
        this.hasErrorByBookmarking.set(true);
      },
      complete: () => console.log('Completed deleting bookmark')
    })
  }

  public bookmarkNovel(novelURL: string) {
    return this.httpClient.post(
      `${this.ROOT_URL}/bookmarks/add`,
      { novelURL: novelURL },
      { observe: 'response' });
  }

  public setBookmarkNovel(novelURL: string) {
    this.bookmarkNovel(novelURL)
      .subscribe({
        next: () => {
          this.hasSuccessfullyBookmarked.set(true);
        },
        error: () => {
          this.hasSuccessfullyBookmarked.set(false);
          this.hasErrorByBookmarking.set(true);
        },
      });
  }

  public getPaginatorHotChapters(page: number, limit: number): Observable<PaginatedHotChapters> {
    return this.httpClient.get<PaginatedHotChapters>(`${this.ROOT_URL}/hot-chapters/get-paginated/${page}/${limit}`);
  }

  public getNovels(): Observable<Novel[]> {
    return this.httpClient.get<Novel[]>(`${this.ROOT_URL}/novels/all`);
  }


}
