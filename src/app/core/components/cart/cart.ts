import { Component } from '@angular/core';
import { Game } from '../../../pages/games/games';
import { Cart } from '../../services/cart';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartPage {
  protected games : Game[] = [];

  constructor(private cartService : Cart) {
    this.cartService.cartItemHasChanged().subscribe((games: Array<Game>) => {
      this.games = games;
    })
  }
}
