import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Reserva = { hora: string; nombre: string; cancha: string };

@Component({
  selector: 'app-home-club',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-club.html',
  styleUrls: ['./home-club.scss']
})
export class HomeClub {
  clubNombre = 'PadelPoint';
  reservasHoy = 12;
  canchasDisponibles = 4;

  // Datos simulados de próximas reservas. Reemplazar con datos reales desde un service
  proximasReservas: Reserva[] = [
    { hora: '10:00', nombre: 'Juan Pérez',  cancha: 'Cancha 1' },
    { hora: '11:00', nombre: 'María García', cancha: 'Cancha 2' },
    { hora: '12:00', nombre: 'Carlos Rodríguez', cancha: 'Cancha 1' },
  ];


  goInicio() {}
  goReservas() {}
  goPerfil() {}
  verTodas() {}
  cargarTurnoManual() {}
  cargaMasiva() {}
  cerrarSesion() {}
}
