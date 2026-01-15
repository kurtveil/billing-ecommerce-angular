import { Component } from '@angular/core';
import { StoreComponent } from './store/store.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-ecommerce',
  imports: [StoreComponent, RouterOutlet],
  templateUrl: './ecommerce.component.html',
  styleUrl: './ecommerce.component.scss',
})
export class EcommerceComponent {

}
