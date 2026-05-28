import { Component } from '@angular/core';

interface Step {
  number: string;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss',
})
export class HowItWorksComponent {
  steps: Step[] = [
    { number: '1', icon: '📝', title: 'Registrate', description: 'Creá tu cuenta en segundos, sin tarjeta de crédito' },
    { number: '2', icon: '⚙️', title: 'Configurá tu negocio', description: 'Agregá tu equipo, servicios y horarios' },
    { number: '3', icon: '🎉', title: '¡Listo!', description: 'Empezá a gestionar todo desde un solo lugar' },
  ];
}
