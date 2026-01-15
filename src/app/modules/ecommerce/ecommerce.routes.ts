// home.routes.ts
import { Routes } from '@angular/router';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart.component';
import { EcommerceComponent } from './ecommerce.component';
import { StoreComponent } from './store/store.component';

export const ecommerceRoutes: Routes = [
    {
        path: 'cart',
        component: ShoppingCartComponent
    },
    {
        path: '',
        component: StoreComponent
    },
];