import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { MaterialModule } from '../../core/modules/material.module';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { SharedService } from '../../core/services/shared.service';
import { User } from '../../shared/models/user.model';
import { ShoppingCartComponent } from '../ecommerce/shopping-cart/shopping-cart.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
  imports: [MaterialModule, RouterOutlet, RouterModule, ShoppingCartComponent],
})
export class HomeComponent implements OnInit {
  protected readonly fillerNav = [
    { name: 'Products', route: "/home/products" },
    { name: 'Transacciones', route: "/home/transactions" },
    { name: 'Ecommerce', route: '/home/ecommerce' },
    { name: 'About me', route: 'drafts' }
  ];
  protected readonly isMobile = signal(true);
  public user = new User();

  constructor(
    public router: Router,
    public sharedService: SharedService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.user = JSON.parse(sessionStorage.getItem('user') || '{}') as User;
    }

  }

  signOut() {
    this.sharedService.logout();
    this.router.navigate(['/login']);
  }
}
