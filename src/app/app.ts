import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { Services } from './components/services/services';
import { HowItWorksComponent } from './components/how-it-works/how-it-works';
import { ForBusiness } from './components/for-business/for-business';
import { ForOwnersComponent } from './components/for-owners/for-owners';
import { Testimonials } from './components/testimonials/testimonials';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    HeroComponent,
    Services,
    HowItWorksComponent,
    ForBusiness,
    ForOwnersComponent,
    Testimonials,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
