import { Component, inject, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { MaterialModule } from '../../core/modules/material.module';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { SharedService } from '../../core/services/shared.service';
import { User } from '../../shared/models/user.model';
import { CartService } from '@app/core/services/cart/cart.service';
import { ThemeService } from '@app/core/services/theme.service';
import { FooterComponent } from '@app/shared/footer/footer.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
  imports: [
    MaterialModule,
    RouterOutlet,
    RouterModule,
    FooterComponent
  ],
})
export class HomeComponent implements OnInit {
  protected readonly fillerNav = [
    {
      menu: 'Tienda Online', paths: [
        { name: 'Ecommerce', route: '/home/ecommerce' , icon: 'dashboard'},
        { name: 'Products', route: "/home/products", icon: 'inventory_2' },
        { name: 'Transacciones', route: "/home/transactions", icon: 'receipt_long' },
      ]
    },
    {
      menu: 'Configuration', paths: [
        { name: 'About me', route: '/home/about-me', icon: 'person' },
        { name: 'Categorias', route: '/home/categories', icon: 'category' },
        { name: 'Profile', route: '/home/profile', icon: 'account_circle' },
      ]
    }

  ];
  protected readonly isMobile = signal(false);
  public user = new User();
  public themeService = inject(ThemeService);

  constructor(
    public router: Router,
    public sharedService: SharedService,
    public cartService: CartService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.user = JSON.parse(sessionStorage.getItem('user') || '{}') as User;
    }
    console.log(this.cartService.totalItems());

  }

  signOut() {
    this.sharedService.logout();
    this.router.navigate(['/login']);
  }
}
