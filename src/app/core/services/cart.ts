import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Game } from '../../pages/games/games';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cartItems = new BehaviorSubject<Array<Game>>([]);

  public addItem(item: Game) : void{
    let cartItems = this.cartItems.getValue();
    cartItems.push(item);
    this.cartItems.next(cartItems);
    console.log(cartItems);
  }

  public cartItemHasChanged() : Observable<Array<Game>> {
    return this.cartItems.asObservable();
  }
}

