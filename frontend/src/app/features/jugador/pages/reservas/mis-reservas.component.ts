import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, CommonModule } from '@angular/common';
import { NgForOf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { TurnoAbiertoService } from '../../../home/home-player/services/turno-abierto.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { DetalleTurno } from '../../../../shared/models/turno.model';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.scss'],
  standalone: true,
  imports: [CommonModule, NgForOf, DatePipe]
})
export class MisReservasComponent implements OnInit {
  private http = inject(HttpClient);
  private turnoService = inject(TurnoAbiertoService);
  private notif = inject(NotificationService);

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
  misSolicitudes = signal<DetalleTurno[]>([]);
  cargandoSolicitudes = signal(false);
  idJugador = signal<number>(0);

  ngOnInit(): void {
    // Obtener id jugador actual
    this.http.get<{ id: number }>('/api/jugador/me').subscribe({
      next: (jugador) => {
        this.idJugador.set(jugador.id);
        if (this.idJugador()) {
          this.cargarMisSolicitudes();
        }
      },
      error: (err) => {
        console.error('Error al obtener usuario:', err);
        this.notif.error('No se pudo obtener tu información', 'Error');
      }
    });
  }

  cargarMisSolicitudes(): void {
    this.cargandoSolicitudes.set(true);
    this.turnoService.getMisSolicitudes(this.idJugador()).subscribe({
      next: (solicitudes) => {
        this.misSolicitudes.set(solicitudes);
        this.cargandoSolicitudes.set(false);
      },
      error: (err) => {
        console.error('Error al cargar solicitudes:', err);
        this.notif.error('No se pudieron cargar tus solicitudes', 'Error');
        this.cargandoSolicitudes.set(false);
      }
    });
  }

  cancelarSolicitud(solicitud: DetalleTurno): void {
    if (!confirm(`¿Estás seguro de cancelar tu solicitud para unirte a este turno?`)) {
      return;
    }

    this.turnoService.cancelarSolicitud(solicitud.id).subscribe({
      next: () => {
        this.notif.success('Solicitud cancelada correctamente', 'Solicitud');
        this.cargarMisSolicitudes(); 
      },
      error: (err) => {
        console.error('Error al cancelar solicitud:', err);
        const mensaje = err.error?.message || 'No se pudo cancelar la solicitud';
        this.notif.error(mensaje, 'Error');
      }
    });
  }

  getEstadoBadgeClass(estado: string): string {
    const clases: Record<string, string> = {
      'disponible': 'pendiente',
      'seleccionado': 'confirmada',
      'cancelado': 'cancelada'
    };
    return clases[estado] || 'pendiente';
  }

  getEstadoTexto(estado: string): string {
    const textos: Record<string, string> = {
      'disponible': 'Pendiente',
      'seleccionado': 'Confirmado',
      'cancelado': 'Cancelado'
    };
    return textos[estado] || estado;
  }

  puedeCancel(solicitud: DetalleTurno): boolean {
    return solicitud.estado !== 'cancelado';
  }
}
