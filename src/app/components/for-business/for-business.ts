import { Component } from '@angular/core';

interface BusinessType {
  icon: string;
  title: string;
  features: string[];
  accent: string;
}

@Component({
  selector: 'app-for-business',
  templateUrl: './for-business.html',
  styleUrl: './for-business.scss',
})
export class ForBusiness {
  types: BusinessType[] = [
    {
      icon: '🐾',
      title: 'Solo Petshop',
      features: ['Punto de venta integrado', 'Control de inventario', 'Fichas de mascotas', 'Turnos para grooming y servicios'],
      accent: 'pink',
    },
    {
      icon: '🏥',
      title: 'Solo Veterinaria',
      features: ['Historial clínico digital', 'Agenda por veterinario', 'Módulo de laboratorio', 'Carnet QR para mascotas'],
      accent: 'teal',
    },
    {
      icon: '🤝',
      title: 'Petshop + Veterinaria',
      features: ['Todo lo anterior combinado', 'Un solo sistema para todo', 'Reportes unificados', 'Gestión centralizada'],
      accent: 'yellow',
    },
  ];
}
