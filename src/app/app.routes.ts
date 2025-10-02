import { Routes } from '@angular/router';
import { TextBookmarkComponent } from './text-bookmark/text-bookmark.component';
import { TextViewComponent } from './text-view/text-view.component';
import { TextReaderComponent } from './text-reader/text-reader.component';
import { HomeViewComponent } from './home-view/home-view.component';
import { ChapterScrapperViewComponent } from './chapter-scrapper-view/chapter-scrapper-view.component';
import { ErrorPageComponent } from "./error-page/error-page.component";
import { LoginPageComponent } from "./login-page/login-page.component";
import { authGuard } from "./auth.guard";

export const routes: Routes = [
  { path: '', component: HomeViewComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginPageComponent },
  { path: 'hot-chapters', component: TextViewComponent, canActivate: [authGuard] },
  { path: 'home', component: HomeViewComponent, canActivate: [authGuard] },
  { path: 'bookmark', component: TextBookmarkComponent, canActivate: [authGuard] },
  { path: 'reader/:novelUrl/:chapterURL', component: TextReaderComponent, canActivate: [authGuard] },
  { path: 'chapter-scrapper', component: ChapterScrapperViewComponent, canActivate: [authGuard] },
  { path: 'novel-collection', component: TextBookmarkComponent, canActivate: [authGuard] },
  { path: 'error', component: ErrorPageComponent },
  { path: '**', redirectTo: '/error' }
];
