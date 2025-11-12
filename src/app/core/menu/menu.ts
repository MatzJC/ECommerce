import { Component, computed, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common'; 
import { Cart } from '../../core/services/cart';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, CommonModule], // Adicionando CommonModule
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu {
  // Variável que armazena a contagem de itens no carrinho para o badge.
  cartCount = computed(() => this.cartService.cartItemCount());

  constructor(private cartService: Cart) {}

}

