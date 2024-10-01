import { Routes } from '@angular/router';
import { TextBookmarkComponent } from './text-bookmark/text-bookmark.component';
import { TextViewComponent } from './text-view/text-view.component';
import { TextReaderComponent } from './text-reader/text-reader.component';
import { HomeViewComponent } from './home-view/home-view.component';
export const routes: Routes = [
    {path:'hot-chapters',component: TextViewComponent},
    {path:'home',component: HomeViewComponent},
    {path:'bookmark',component: TextBookmarkComponent},
    {path:'reader',component: TextReaderComponent},
];
