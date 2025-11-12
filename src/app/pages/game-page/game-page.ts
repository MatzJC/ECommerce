import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Game } from '../games/games';
import {CommonModule, CurrencyPipe} from '@angular/common';
import { GameService } from '../../core/services/game-service'; // Assumindo este novo path
import { Cart } from '../../core/services/cart';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game-page',
  standalone: true, // Adicionando standalone: true
  imports: [CurrencyPipe, CommonModule, FormsModule],
  templateUrl: './game-page.html',
  styleUrl: './game-page.scss'
})
export class GamePage implements OnInit { 

  produtoId: string | null = null;

  public game?: Game; 

  isModalOpen: WritableSignal<boolean> = signal(false); 
  selectedQuantity: WritableSignal<number> = signal(1);


  constructor(
    private route: ActivatedRoute,
    private gameService: GameService,
    private cartService : Cart
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.produtoId = params.get('id'); 

      if (this.produtoId) {

        const gameIdAsNumber = +this.produtoId; // O '+' converte string para number


        this.gameService.getGameById(gameIdAsNumber).subscribe({
          next: (foundGame) => {
            // Atribui o jogo QUANDO o HTTP retornar
            this.game = foundGame; 
          },
          error: (err) => {
            console.error(`Erro ao buscar jogo com ID ${this.produtoId}:`, err);
            this.game = undefined; 
          }
        });
      }
    });
  }

  openQuantityModal() {
    this.selectedQuantity.set(1); 
    this.isModalOpen.set(true);
    }

  closeModal() {
    this.isModalOpen.set(false);
  }

  addToCartWithQuantity() {
    const quantity = this.selectedQuantity();
    if (this.game && quantity > 0) {
      this.cartService.addItem(this.game, quantity);
      this.closeModal();
      console.log(`[Carrinho] ${quantity}x ${this.game.titulo} adicionado com sucesso.`);
    } else {
      console.warn("Não é possível adicionar ao carrinho: Jogo não carregado ou quantidade inválida.");
    }
  }

    updateQuantity(event: Event) {
    const value = parseInt((event.target as HTMLInputElement).value, 10);

    if (value > 0) {
      this.selectedQuantity.set(value);
    } else {
      (event.target as HTMLInputElement).value = '1';
      this.selectedQuantity.set(1); 
    }
  }
}