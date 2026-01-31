import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  
  // Inicializamos el signal como 'false' por defecto
  isDarkMode = signal<boolean>(false);

  constructor() {
    // 1. Solo leemos de localStorage si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem('user-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      this.isDarkMode.set(savedTheme === 'dark' || (!savedTheme && prefersDark));
    }

    // 2. El efecto también debe protegerse o se ejecutará solo en cliente tras el render
    effect(() => {
      const isDark = this.isDarkMode();
      if (isPlatformBrowser(this.platformId)) {
        const theme = isDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('user-theme', theme);
      }
    });
  }

  toggleTheme() {
    this.isDarkMode.update(dark => !dark);
  }
}