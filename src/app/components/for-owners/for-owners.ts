import { Component } from '@angular/core';

interface OwnerFeature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-for-owners',
  templateUrl: './for-owners.html',
  styleUrl: './for-owners.scss',
})
export class ForOwnersComponent {
  features: OwnerFeature[] = [
    { icon: '📱', title: 'Turnos 24/7', description: 'Agendá desde tu celular, cuando quieras', color: 'pink' },
    { icon: '📋', title: 'Historial médico', description: 'Accedé al historial de tu mascota en cualquier momento', color: 'teal' },
    { icon: '🎫', title: 'Carnet QR', description: 'Identificación única con código QR para emergencias', color: 'yellow' },
    { icon: '🔔', title: 'Recordatorios', description: 'No te pierdas ni una vacuna o turno', color: 'pink' },
    { icon: '🏪', title: 'Servicios cercanos', description: 'Encontrá petshops y clínicas cerca tuyo', color: 'teal' },
    { icon: '⭐', title: 'Beneficios', description: 'Acumulá puntos y disfrutá descuentos', color: 'yellow' },
  ];
}
