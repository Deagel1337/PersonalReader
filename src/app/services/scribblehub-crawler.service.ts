import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { HotChapter } from "../model/HotChapter";
import { Novel } from "../model/Novel";
import { Observable } from "rxjs";
import { INovelChapter } from "../model/NovelChapter";
import { IBookmark } from "../model/Bookmark";
import { environment } from '../../../environments/environment';
import { jwtDecode } from "jwt-decode";
import { PaginatedHotChapters } from "../../common/types";
import { Router } from "@angular/router";

export type TempHotChapterInfo = {
  novelUrl: string;
  description?: string[],
  chapters?: INovelChapter[],

}

export type LoginResponse = {
  user: {
    email: string,
    id: string,
    username: string,
  },
  token: string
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

  constructor(
    private readonly httpClient: HttpClient,
    private readonly router: Router
  ) { }

  public getHotChapters() {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };

    return this.httpClient.get<HotChapter[]>(`${this.ROOT_URL}/hot-chapters/all`, httpOptions);
  }

  public fetchAndSetHotChapters() {
    this.redirectToLoginIfTokenExpired()

    this.getHotChapters().subscribe({
      next: (hotChapters) => this.hotChaptersSignal.set(hotChapters),
      error: (error: Error) => this.scribblehubWebCrawlerError.set(error),
      complete: () => console.log('Completed fetching hot chapters')
    });
  }

  public addNovelToDatabase(novelUrl: string, isHotChapter: Boolean): Observable<Novel> {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };

    return this.httpClient.post<Novel>(`${this.ROOT_URL}/novels/add`, {
      novelUrl: novelUrl,
      isHotChapter: isHotChapter
    }, httpOptions);
  }

  public fetchAndSetUserSelectedNovel(novelUrl: string, isHotChapter: boolean) {
    this.redirectToLoginIfTokenExpired()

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
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };
    return this.httpClient.get<TempHotChapterInfo>(`${this.ROOT_URL}/hot-chapters/temp-info?novelUrl=${novelUrl}`, httpOptions);
  }

  public getNovelWithChapterInfo(novelUrl: string, isHotChapter: boolean): Observable<Novel> {
    this.redirectToLoginIfTokenExpired()

    // Führe die GET-Anfrage aus und gib das Observable zurück
    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };
    return this.httpClient.put<Novel>(`${this.ROOT_URL}/novels/get-with-chapter-info`, {novelUrl:novelUrl, isHotChapter: isHotChapter}, httpOptions);
  }

  public fetchAndSetNovelWitChapterInfo(novelUrl: string, isHotChapter: boolean) {
    this.redirectToLoginIfTokenExpired()

    this.getNovelWithChapterInfo(novelUrl, isHotChapter).subscribe({
      next: (novel) => this.novelWithChapterInfo.set(novel),
      error: (error) => console.error(error),
      complete: () => console.log('Completed fetching user novel with chpater info')
    });
  }

  public getChapterContent(chapterURL: string, novelUrl: string): Observable<INovelChapter> {
    this.redirectToLoginIfTokenExpired()

    const encodedChapterURL = encodeURIComponent(chapterURL);
    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };
    return this.httpClient.get<INovelChapter>(`${this.ROOT_URL}/novel-chapters/chapter-with-content?novelUrl=${novelUrl}&chapterURL=${encodedChapterURL}`, httpOptions);
  }

  public getFetchNovelWithChapterContent(chapterURL: string, novelId: string) {
    this.redirectToLoginIfTokenExpired()

    this.getChapterContent(chapterURL, novelId).subscribe({
      next: (novelWithChapterContent) => this.novelWithChapterContent.set(novelWithChapterContent),
      error: (error) => {
        console.error(error)
      },
      complete:() => console.log('Completed fetching novel with chapter content')
    })
  }

  public getBookmarkedNovels() {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };
    this.httpClient.get<IBookmark[]>(`${this.ROOT_URL}/bookmarks/all`, httpOptions)
      .subscribe({
      next: (bookmarkedNovels) => this.bookmarkedNovels.set(bookmarkedNovels),
      error: (error) => console.error(error),
      complete: () => console.log(`Completed fetching bookmarked novels`)
    })
  }

  public deleteBookmark(novelId: string) {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };

    return this.httpClient.delete(`${this.ROOT_URL}/bookmarks/delete/${novelId}`, httpOptions)
    .subscribe({
      next: () => {
        this.getBookmarkedNovels();
        this.hasErrorByBookmarking.set(false);
      },
      error: () => {
        this.hasErrorByBookmarking.set(true);
      },
      complete: () => console.log('Completed deleting bookmark')
    });
  }

  public bookmarkNovel(novelURL: string): Observable<HttpResponse<Object>> {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders()),
      observe: 'response' as const // Typensicherheit für observe
    };

    return this.httpClient.post(`${this.ROOT_URL}/bookmarks/add`, { novelURL }, httpOptions);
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
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };

    return this.httpClient.get<PaginatedHotChapters>(`${this.ROOT_URL}/hot-chapters/get-paginated/${page}/${limit}`, httpOptions);
  }

  public getNovels(): Observable<Novel[]> {
    this.redirectToLoginIfTokenExpired()

    const httpOptions = {
      headers: this.setTokenHeader(new HttpHeaders())
    };
    return this.httpClient.get<Novel[]>(`${this.ROOT_URL}/novels/all`, httpOptions);
  }

  public loginNovelUser(email: string, password: string): void {
    const login = this.httpClient.post<LoginResponse>(`${this.ROOT_URL}/users/login`, {
      email: email,
      password: password
    });

    login.subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
      },
      error: (error) => {
        console.error(error);
      },
      complete: () => console.log('Completed login')
    })
  }

  public loginUserObservable(email: string, password: string): Observable<LoginResponse> {
    this.redirectToLoginIfTokenExpired()

    return this.httpClient.post<LoginResponse>(`${this.ROOT_URL}/users/login`, {
      email: email,
      password: password
    });
  }

  public setTokenHeader(httpHeaders: HttpHeaders): HttpHeaders {
    const token = localStorage.getItem('token');
    if (token) {
      return httpHeaders.set('Authorization', `Bearer ${token}`);
    }
    return httpHeaders;
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload: any = jwtDecode(token);
      const currentTime = Math.floor(Date.now() / 1000);
      return !payload.exp || payload.exp < currentTime;
    } catch {
      return true;
    }
  }

  private redirectToLoginIfTokenExpired() {
    const token = localStorage.getItem('token');
    if (!token || this.isTokenExpired(token)) {
      this.router.navigate(['/login']);
      return true;
    }
    return false;
  }
}
