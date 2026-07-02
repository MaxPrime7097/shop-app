import { Component, HostListener, inject, input, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private platformId = inject(PLATFORM_ID);
  isMenuOpen = false;
  isMobile = isPlatformBrowser(this.platformId) && window.innerWidth <= 768;

  @HostListener('window:resize')
  onResize() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isMobile = window.innerWidth <= 768;
    if (!this.isMobile) this.isMenuOpen = false;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  favoritesCount = input(0);
}
