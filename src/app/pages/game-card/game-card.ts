import { Component, EventEmitter, Input, Output } from '@angular/core';
import {Game} from '../games/games'

@Component({
  selector: 'app-game-card',
  imports: [],
  templateUrl: './game-card.html',
  styleUrl: './game-card.scss'
})
export class GameCard {
  @Input()
  public game?: Game;

  @Output()
  public onBuyClicked = new EventEmitter<string>();

  onClick() {
    this.onBuyClicked.emit(this.game?.titulo);
  }
}
