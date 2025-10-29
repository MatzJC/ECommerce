import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CurrencyPipe} from '@angular/common';
import { GameService } from '../../core/services/game-service';

export interface Game {
  id: string;
  titulo: string;
  texto: string;
  img: string;
  price: number
}

@Component({
  selector: 'app-games',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './games.html',
  styleUrls: ['./games.scss']
})
export class GamesComponent implements OnInit {
  public titulo: string = "";
  public texto: string = "";
  public img: string = "";


  public games: Game[] = [];

    constructor(private gameService: GameService) {}

  ngOnInit(): void {
    // 3. Carrega a lista de jogos usando o método do serviço
    this.games = this.gameService.getAllGames();
    console.log('Catálogo de jogos carregado:', this.games);
  }
}

