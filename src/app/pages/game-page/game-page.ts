import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Game } from '../games/games';
import {CommonModule, CurrencyPipe} from '@angular/common';
import { GameService } from '../../core/services/game-service'; // Assumindo este novo path
import { Cart } from '../../core/services/cart';

@Component({
  selector: 'app-game-page',
  standalone: true, // Adicionando standalone: true
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './game-page.html',
  styleUrl: './game-page.scss'
})
// 1. Implementa OnInit
export class GamePage implements OnInit { 
  produtoId: string | null = null;

  public game?: Game; 


  constructor(
    private route: ActivatedRoute,
    private gameService: GameService,
    private cartService : Cart
  ) {}
  
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.produtoId = params.get('id');
    
      if (this.produtoId) { // Simplificando a verificação de null/undefined
        this.game = this.gameService.getGameById(this.produtoId);
        
        if (!this.game) {
          console.error(`Jogo com ID ${this.produtoId} não encontrado.`);
        }
      }
    });
  }

  addToCart() {
    if (this.game) {
      this.cartService.addItem(this.game);
      alert(`[Carrinho] Jogo ${this.game.titulo} adicionado com sucesso.`); 
    } else {
      alert("Não é possível adicionar ao carrinho: Jogo não carregado.");
    }
  }
}
