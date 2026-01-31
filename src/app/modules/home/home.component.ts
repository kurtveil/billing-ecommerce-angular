import { Component, inject, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { MaterialModule } from '../../core/modules/material.module';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { SharedService } from '../../core/services/shared.service';
import { User } from '../../shared/models/user.model';
import { CartService } from '@app/core/services/cart/cart.service';
import { ThemeService } from '@app/core/services/theme.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
  imports: [MaterialModule, RouterOutlet, RouterModule],
})
export class HomeComponent implements OnInit {
  protected readonly fillerNav = [
    { name: 'Products', route: "/home/products" },
    { name: 'Transacciones', route: "/home/transactions" },
    { name: 'Ecommerce', route: '/home/ecommerce' },
    { name: 'About me', route: 'drafts' }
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
