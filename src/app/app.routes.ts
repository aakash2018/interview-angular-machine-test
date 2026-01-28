import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Detail } from './detail/detail';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'detail/:id', component: Detail },
    { path: '**', redirectTo: '/home' }
];
