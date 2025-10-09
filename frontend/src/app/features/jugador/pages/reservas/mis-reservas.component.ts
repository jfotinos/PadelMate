import { Component } from '@angular/core';
import { DatePipe, CommonModule } from '@angular/common';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.scss'],
  standalone: true,
  imports: [CommonModule, NgForOf, DatePipe]
})
export class MisReservasComponent {
  proximasReservas = [
    {
      club: 'Club de Pádel Central',
      cancha: 'Cancha 3',
      fecha: new Date(2024, 6, 15, 18, 0),
      estado: 'confirmada'
    },
    {
      club: 'Club de Pádel Norte',
      cancha: 'Cancha 1',
      fecha: new Date(2024, 6, 22, 19, 30),
      estado: 'confirmada'
    }
  ];

  pasadasReservas = [
    {
      club: 'Club de Pádel Sur',
      cancha: 'Cancha 2',
      fecha: new Date(2024, 6, 8, 20, 0),
      estado: 'cancelada'
    }
  ];
}
