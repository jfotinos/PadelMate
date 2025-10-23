import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Turno {
  fecha: string;
  hora: string;
  cancha: string;
  usuario: string;
  estado: 'Libre' | 'Ocupado';
}

@Component({
  selector: 'app-gestion-turnos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gestion-turnos.component.html',
  styleUrl: './gestion-turnos.component.scss'
})
export class GestionTurnosComponent {
  turnos: Turno[] = [
    { fecha: '15/07/2024', hora: '18:00', cancha: 'Cancha 1', usuario: '-', estado: 'Libre' },
    { fecha: '15/07/2024', hora: '19:00', cancha: 'Cancha 2', usuario: 'Juan Pérez', estado: 'Ocupado' },
    { fecha: '16/07/2024', hora: '10:00', cancha: 'Cancha 1', usuario: '-', estado: 'Libre' },
    { fecha: '16/07/2024', hora: '11:00', cancha: 'Cancha 2', usuario: 'Ana Gómez', estado: 'Ocupado' },
    { fecha: '17/07/2024', hora: '17:00', cancha: 'Cancha 1', usuario: '-', estado: 'Libre' },
  ];
}