import { Component, computed, Signal } from '@angular/core';
import { Game } from '../../../pages/games/games';
import { Cart, CartItem } from '../../services/cart';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class CartPage {
  // 1. A propriedade agora é um Signal que contém CartItem[]
  protected cartItems: Signal<CartItem[]>;

    totalPrice = computed(() => {
    return this.cartItems().reduce((total, item) => {
      return total + (item.game.price * item.quantity);
    }, 0);
  });

  // Modelo (model) para o formulário de checkout
  checkoutForm = {
    name: '',
    email: '',
    address: '',
    paymentMethod: 'creditCard' 
  };

  constructor(private cartService: Cart) {
    // 2. Buscamos o ReadonlySignal do serviço
    this.cartItems = this.cartService.getCartItems();

  }

  // 3. (Opcional, mas recomendado) Adiciona a função de remover
  removeItem(gameId: number): void {
    this.cartService.removeItem(gameId);
  }
  // Função de submissão do formulário (chamada pelo HTML)
  checkout(): void {
    if (this.cartItems().length === 0) {
      console.warn("O carrinho está vazio. Não é possível finalizar a compra.");
      return;
    }
    
    // Processo de finalização (simulado)
    console.log("Pedido Enviado!");
    console.log("Cliente:", this.checkoutForm);
    console.log("Itens:", this.cartItems());
    console.log("Total:", this.totalPrice());
    
    this.checkoutForm = { name: '', email: '', address: '', paymentMethod: 'creditCard' };
    
    alert('Pedido finalizado com sucesso! (Verifique o console para os detalhes)');
  }
}
