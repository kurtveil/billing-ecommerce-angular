import { isPlatformBrowser } from '@angular/common';
import { computed, Inject, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product } from '@app/modules/ecommerce/store/store.component';
// Definimos un tipo para el item del carrito que incluya cantidad
export interface CartItem extends Product {
  quantity: number;
}
@Injectable({
  providedIn: 'root',
})
export class CartService {
  private snackBar = inject(MatSnackBar); // Inyectamos el servicio de alertas
  public cartItems = signal<CartItem[]>([]); // Carga inicial
  private platformId = inject(PLATFORM_ID);
  // Total de dinero
  totalPrice = computed(() =>
    this.cartItems().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  // Total de unidades
  totalItems = computed(() =>
    this.cartItems().reduce((acc, item) => acc + item.quantity, 0)
  );


  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadFromLocalStorage();
    }
  }

  addToCart(product: Product) {
    this.cartItems.update(items => {
      const existingItem = items.find(i => i.id === product.id);
      let newItems;
      if (existingItem) {
        newItems = items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      } else {
        newItems = [...items, { ...product, quantity: 1 }];
      }

      this.saveToLocalStorage(newItems); // Guardar
      return newItems;
    });

    // LANZAR NOTIFICACIÓN
    this.snackBar.open(`${product.name} añadido al carrito`, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }

  removeFromCart(productId: number) {
    this.cartItems.update(items => items.filter(i => i.id !== productId));
  }

  confirmPurchase() {
    if (this.cartItems().length === 0) return;

    // Aquí simularíamos el envío al servidor
    console.log('Enviando pedido...', this.cartItems());

    // Notificación de éxito
    this.snackBar.open('¡Compra realizada con éxito! 🎉', 'OK', {
      duration: 5000
    });

    // Limpiamos el carrito y el LocalStorage
    this.cartItems.set([]);
    localStorage.removeItem('my_shop_cart');
  }

  /// --- PERSISTENCIA (Segura para SSR) ---
  private saveToLocalStorage(items: CartItem[]) {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cart_storage', JSON.stringify(items));
    }
  }

  private loadFromLocalStorage() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('cart_storage');
      if (saved) {
        this.cartItems.set(JSON.parse(saved));
      }
    }
  }
}
