import { Component, OnInit, inject, signal, computed } from '@angular/core';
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

  // Computed signals para filtrar solicitudes
  solicitudesActivas = computed(() => {
    const ahora = new Date();
    console.log('Computed solicitudesActivas ejecutándose');
    console.log('Fecha actual:', ahora);
    
    // Mostramos todas las solicitudes futuras
    const futuras = this.misSolicitudes().filter(s => {
      if (!s.turno?.fecha || !s.turno?.horaInicio) {
        console.log('Solicitud sin fecha/hora:', s);
        return false;
      }
      
      const fechaTurno = new Date(`${s.turno.fecha}T${s.turno.horaInicio}`);
      const yaOcurrio = fechaTurno < ahora;
      
      console.log(`Solicitud ID ${s.id}: Fecha=${fechaTurno}, YaOcurrió=${yaOcurrio}, Estado=${s.estado}`);
      
      return !yaOcurrio;
    });

    console.log('Solicitudes futuras filtradas:', futuras.length);

    // Order by estado (seleccionado, disponible, cancelado) y fecha/hora
    return futuras.sort((a, b) => {
      const prioridadEstado = { 'seleccionado': 1, 'disponible': 2, 'cancelado': 3 };
      const prioridadA = prioridadEstado[a.estado] || 999;
      const prioridadB = prioridadEstado[b.estado] || 999;
      
      if (prioridadA !== prioridadB) {
        return prioridadA - prioridadB;
      }

      const fechaA = new Date(`${a.turno!.fecha}T${a.turno!.horaInicio}`);
      const fechaB = new Date(`${b.turno!.fecha}T${b.turno!.horaInicio}`);
      return fechaA.getTime() - fechaB.getTime();
    });
  });

  historialTurnos = computed(() => {
    const ahora = new Date();
    return this.misSolicitudes().filter(s => {
      if (!s.turno?.fecha || !s.turno?.horaInicio) return false;
      
      const fechaTurno = new Date(`${s.turno.fecha}T${s.turno.horaInicio}`);
      const yaOcurrio = fechaTurno < ahora;
      // Se agregan al historial solo los que ya pasaron, con estado "seleccionado"
      return yaOcurrio && s.estado === 'seleccionado';
    });
  });

  ngOnInit(): void {
    // Obtener id jugador actual
    this.http.get<{ id: number }>('/api/player/usuario').subscribe({
      next: (jugador) => {
        console.log('Jugador obtenido:', jugador);
        this.idJugador.set(jugador.id);
        if (this.idJugador()) {
          console.log('Cargando solicitudes para jugador ID:', this.idJugador());
          this.cargarMisSolicitudes();
        }
      },
      error: (err) => {
        console.error('Error al obtener usuario:', err);
        this.notif.error('No se pudo obtener tu información');
      }
    });
  }

  cargarMisSolicitudes(): void {
    this.cargandoSolicitudes.set(true);
    this.turnoService.getMisSolicitudes(this.idJugador()).subscribe({
      next: (solicitudes) => {
        console.log('Solicitudes recibidas del backend:', solicitudes);
        console.log('Total de solicitudes:', solicitudes.length);
        this.misSolicitudes.set(solicitudes);
        console.log('Solicitudes guardadas en signal:', this.misSolicitudes());
        console.log('Solicitudes activas (computed):', this.solicitudesActivas());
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
