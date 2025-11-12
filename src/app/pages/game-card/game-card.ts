import { Component, EventEmitter, Input, Output } from '@angular/core';
import {Game} from '../games/games'

@Component({
  selector: 'app-game-card',
  standalone: true, 
  imports: [],
  templateUrl: './game-card.html',
  styleUrls: ['./game-card.scss']
})
export class GameCard {
  @Input()
  public game?: Game;

  @Output() public onBuyClicked = new EventEmitter<Game>();

  onClick() {
    if (this.game) {
      this.onBuyClicked.emit(this.game);
    }
  }
}
