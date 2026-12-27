import { Routes } from '@angular/router';
import { LogInComponent } from './public/pages/log-in/log-in.component';
import { PublicLayoutComponent } from './public/_layout/public-layout.component';
import { PrivateLayoutComponent } from './private/_layout/private-layout.component';
import { authGuard, publicGuard } from './shared/guards/routing.guard';
import { FavoritesComponent } from './private/pages/favorites/favorites.component';
import { HomeComponent } from './private/pages/home/home.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'private/home',
    pathMatch: 'full',
  },
  {
    path: 'public',
    component: PublicLayoutComponent,
    canActivate: [publicGuard],
    canActivateChild: [publicGuard],
    children: [
      { path: 'log-in', component: LogInComponent },
      { path: '', redirectTo: 'log-in', pathMatch: 'full' },
    ],
  },
  {
    path: 'private',
    component: PrivateLayoutComponent,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'favorites', component: FavoritesComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'private/home' },
];
