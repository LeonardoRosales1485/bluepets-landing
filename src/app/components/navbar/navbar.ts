import { Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);

  navLinks = [
    { label: 'Inicio', target: 'inicio' },
    { label: 'Servicios', target: 'servicios' },
    { label: 'Cómo funciona', target: 'como-funciona' },
    { label: 'Testimonios', target: 'testimonios' },
    { label: 'Contacto', target: 'contacto' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 30);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.isMobileMenuOpen.set(false);
  }

  toggleMobile() {
    this.isMobileMenuOpen.update(v => !v);
  }
}
