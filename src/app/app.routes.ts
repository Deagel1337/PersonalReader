import { Routes } from '@angular/router';
import { TextBookmarkComponent } from './text-bookmark/text-bookmark.component';
import { TextViewComponent } from './text-view/text-view.component';
import { TextReaderComponent } from './text-reader/text-reader.component';
export const routes: Routes = [
    {path:'',component: TextViewComponent},
    {path:'home',component: TextViewComponent},
    {path:'bookmark',component: TextBookmarkComponent},
    {path:'reader',component: TextReaderComponent},
];
