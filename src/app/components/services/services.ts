import { Component } from '@angular/core';

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  title = 'Todo lo que necesitás';
  subtitle = 'Un solo lugar para gestionar todo lo relacionado con tus mascotas';

  services: ServiceItem[] = [
    { icon: '🛒', title: 'Punto de Venta', description: 'Controlá tus ventas, stock y facturación desde un solo lugar', color: 'pink' },
    { icon: '🐾', title: 'Fichas de Mascotas', description: 'Historial completo de cada peludo: datos, vacunas, fotos y más', color: 'teal' },
    { icon: '📅', title: 'Turnos Online', description: 'Que tus clientes agenden solos, 24/7 desde su celular', color: 'yellow' },
    { icon: '📋', title: 'Historial Clínico', description: 'Registros médicos organizados y accesibles al instante', color: 'pink' },
    { icon: '🔬', title: 'Laboratorio', description: 'Gestioná órdenes y resultados de análisis integrados', color: 'teal' },
    { icon: '📊', title: 'Reportes', description: 'Dashboards y métricas para tomar mejores decisiones', color: 'yellow' },
  ];
}
