import { Component } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  text: string;
  accent: string;
}

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  testimonials: Testimonial[] = [
    {
      name: 'Martín González',
      role: 'Dueño de Max y Luna',
      text: 'Puedo ver el historial médico de mis perros antes de cada consulta y agendar turnos desde el celular. ¡Una maravilla!',
      accent: 'pink',
    },
    {
      name: 'Valentina López',
      role: 'Petshop Patitas Felices, CABA',
      text: 'Migramos de las planillas de Excel a Blue Pet y nos cambió la vida. El punto de venta integrado es increíble.',
      accent: 'teal',
    },
    {
      name: 'Dra. Laura Fernández',
      role: 'Veterinaria · VetCenter, Rosario',
      text: 'La agenda por veterinario y el historial clínico digital nos ahorraron horas de trabajo. Muy intuitivo.',
      accent: 'yellow',
    },
  ];

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2);
  }
}
