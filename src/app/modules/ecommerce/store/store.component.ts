import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { CartService } from '@app/core/services/cart/cart.service';
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

@Component({
  selector: 'app-store',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './store.component.html',
  styleUrl: './store.component.scss',
})
export class StoreComponent {
  cartService = inject(CartService);
  router = inject(Router);
  // Usamos signals para que Angular detecte cambios de forma eficiente
  products = signal<Product[]>([
    {
      id: 1,
      name: 'Auriculares Premium',
      price: 299.99,
      description: 'Cancelación de ruido activa y sonido de alta fidelidad.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    },
    {
      id: 2,
      name: 'Reloj Inteligente',
      price: 199.50,
      description: 'Monitoreo de salud 24/7 y batería de 10 días.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    },
    {
      id: 3,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 4,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 5,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 6,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 7,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 8,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 9,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    },
    {
      id: 10,
      name: 'Cámara Mirrorless',
      price: 1200.00,
      description: 'Captura tus mejores momentos con resolución 4K.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500'
    }
  ]);

  constructor() { }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  goToDetail(product: Product){
    console.log(product);
    this.router.navigateByUrl('home/ecommerce/detail');
  }
}
