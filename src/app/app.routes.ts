import { Routes } from '@angular/router';
import { GamesComponent } from './pages/games/games';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { GamePage } from './pages/game-page/game-page';
import { CartPage } from './core/components/cart/cart';


export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'games', component: GamesComponent },
  {path: 'aboutus', component: AboutUs},
  {path: 'games-page/:id', component: GamePage},
  {path: 'cart', component: CartPage},
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
