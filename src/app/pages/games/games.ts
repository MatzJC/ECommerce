import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CurrencyPipe} from '@angular/common';
import { GameService } from '../../core/services/game-service';

export interface Game {
  id: number;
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
  public games: Game[] = [];

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    this.loadGames();
  }

  private loadGames(): void {
    this.gameService.getAllGames().subscribe({
      next: (data) => this.games = data,
      error: (err) => console.error('Erro ao carregar games:', err)
    });
  }
}

