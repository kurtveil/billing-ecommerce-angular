// home.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { BillingComponent } from '../billing/billing.component';
import { EcommerceComponent } from '../ecommerce/ecommerce.component';
import { AboutMeComponent } from '../about-me/about-me.component';

export const homeRoutes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: 'products',
        loadChildren: () =>
          import('../products/products.routes').then(
            (m) => m.productsRoutes
          ),
      },
      {
        path: 'transactions',
        component: BillingComponent
      },
      {
        path: 'ecommerce',
        loadChildren: () =>
          import('../ecommerce/ecommerce.routes').then(
            (m) => m.ecommerceRoutes
          )
      },
       {
        path: 'about-me',
        component: AboutMeComponent
      },
      
    ],
  }
];