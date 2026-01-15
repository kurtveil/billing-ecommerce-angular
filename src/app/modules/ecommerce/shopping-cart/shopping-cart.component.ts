import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatList, MatListModule } from '@angular/material/list';
import { CartService } from '@app/core/services/cart/cart.service';

@Component({
  selector: 'app-shopping-cart',
  imports: [MatCardModule, MatDividerModule, MatListModule, CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.scss',
})
export class ShoppingCartComponent {
  public cartService = inject(CartService)
}
