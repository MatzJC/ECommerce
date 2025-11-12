import { computed, Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Game } from '../../pages/games/games';

export interface CartItem {
  game: Game;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private cartItems: WritableSignal<CartItem[]> = signal([]);

  // Adiciona ou atualiza a quantidade de um item
  public addItem(item: Game, quantity: number = 1): void {
    this.cartItems.update(items => {
      const existingItem = items.find(i => i.game.id === item.id);

      if (existingItem) {
        // Se o item já existe, atualiza a quantidade
        existingItem.quantity += quantity;
      } else {
        // Se é um novo item, adiciona-o
        items.push({ game: item, quantity: quantity });
      }
      return [...items]; // Retorna uma nova array para notificar o signal
    });
    console.log('[Carrinho] Estado atualizado:', this.cartItems());
  }

  // Novo método para remover um item ou reduzir sua quantidade (opcional, mas bom ter)
  public removeItem(itemId: number): void {
    this.cartItems.update(items => items.filter(i => i.game.id !== itemId));
  }
  
  // Novo: Método para obter a lista de itens do carrinho (retorna o signal)
  public getCartItems() {
    return this.cartItems.asReadonly();
  }

  // Novo: Total de itens únicos (para badge, se quiser mudar a lógica para total de produtos, use computed)
  public cartItemCount = computed(() => 
    this.cartItems().reduce((total, item) => total + item.quantity, 0)
  );
}

