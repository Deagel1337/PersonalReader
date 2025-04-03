import { Routes } from '@angular/router';
import { TextBookmarkComponent } from './text-bookmark/text-bookmark.component';
import { TextViewComponent } from './text-view/text-view.component';
import { TextReaderComponent } from './text-reader/text-reader.component';
import { HomeViewComponent } from './home-view/home-view.component';
import { ChapterScrapperViewComponent } from './chapter-scrapper-view/chapter-scrapper-view.component';
import {ErrorPageComponent} from "./error-page/error-page.component";
import {LoginPageComponent} from "./login-page/login-page.component";
export const routes: Routes = [
    { path:'',component: LoginPageComponent},
    { path:'hot-chapters',component: TextViewComponent},
    { path:'home',component: HomeViewComponent},
    { path:'bookmark',component: TextBookmarkComponent},
    { path:'reader/:novelUrl/:chapterURL',component: TextReaderComponent},
    { path:'chapter-scrapper',component: ChapterScrapperViewComponent},
    { path:'novel-collection',component: TextBookmarkComponent},
    { path: 'error', component: ErrorPageComponent },
    { path: '**', redirectTo: '/error' }

];
