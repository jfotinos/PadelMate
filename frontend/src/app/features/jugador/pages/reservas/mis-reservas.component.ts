import { Component, OnInit, inject, signal, ChangeDetectionStrategy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../../core/services/notification.service';
import { DetalleTurno, Turno } from '../../../../shared/models/turno.model';
import { ReservaService } from '../../../../services/reserva.service';
import { TurnoService } from '../../../../services/turno.service';
import { HomePlayerService } from '../../../home/home-player/home-player.service';
import { forkJoin } from 'rxjs';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

import { ListaSolicitudesComponent } from '../../components/lista-solicitudes/lista-solicitudes';
import { ListaReservasPropiasComponent } from '../../components/lista-reservas-propias/lista-reservas-propias';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.scss'],
  standalone: true,
  imports: [CommonModule, ListaSolicitudesComponent, ListaReservasPropiasComponent, FontAwesomeModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MisReservasComponent implements OnInit {

  faSpinner = faSpinner;
  // --- Inyecciones ---
  private notif = inject(NotificationService);
  private reservaService = inject(ReservaService);
  private turnoService = inject(TurnoService);
  private homePlayerService = inject(HomePlayerService);

  // --- Señales de Datos Crudos ---
  misSolicitudes = signal<DetalleTurno[]>([]);
  misTurnosPropios = signal<Turno[]>([]);
  isLoading = signal(true);
  currentUserId = signal<number>(0);

  // --- Señales Computadas (Filtrado de Solicitudes) ---
  solicitudesPendientes = computed(() => {
    const ahora = new Date();
    const todasSolicitudes = this.misSolicitudes();
    
    const filtradas = todasSolicitudes.filter(s => {
      if (!s.turno?.fecha || !s.turno?.horaInicio) return false;
      
      // Excluir solicitudes donde el jugador es el owner del turno
      if (s.turno.owner?.id && s.idJugador === s.turno.owner.id) {
        return false;
      }
      
      const fechaHoraTurno = new Date(`${s.turno.fecha}T${s.turno.horaInicio}`);
      const esFutura = fechaHoraTurno > ahora;
      
      return esFutura;
    });
    
    return filtradas.sort((a, b) => {
      // Order by seleccionado > disponible > cancelado
      const ordenEstado: Record<string, number> = {
        'seleccionado': 1,
        'disponible': 2,
        'cancelado': 3
      };
      const prioridadA = ordenEstado[a.estado] || 999;
      const prioridadB = ordenEstado[b.estado] || 999;
      
      if (prioridadA !== prioridadB) {
        return prioridadA - prioridadB;
      }
      
      // Orderby fecha y hora
      const fechaA = a.turno?.fecha && a.turno?.horaInicio 
        ? new Date(`${a.turno.fecha}T${a.turno.horaInicio}`).getTime() 
        : 0;
      const fechaB = b.turno?.fecha && b.turno?.horaInicio 
        ? new Date(`${b.turno.fecha}T${b.turno.horaInicio}`).getTime() 
        : 0;
      return fechaA - fechaB;
    });
  });

  // --- Señales Computadas (Filtrado de Turnos Propios) ---
  turnosPropiosFuturos = computed(() => {
    const ahora = new Date();
    return this.misTurnosPropios()
      .filter(t => {
        if (!t.fecha || !t.horaInicio) return false;
        const fechaHoraTurno = new Date(`${t.fecha}T${t.horaInicio}`);
        return fechaHoraTurno >= ahora;
      })
      .sort((a, b) => {
        const fechaA = new Date(`${a.fecha}T${a.horaInicio}`).getTime();
        const fechaB = new Date(`${b.fecha}T${b.horaInicio}`).getTime();
        return fechaA - fechaB;
      });
  });

  turnosPropiosPasados = computed(() => {
    const ahora = new Date();
    return this.misTurnosPropios()
      .filter(t => {
        if (!t.fecha || !t.horaInicio) return false;
        const fechaHoraTurno = new Date(`${t.fecha}T${t.horaInicio}`);
        return fechaHoraTurno < ahora;
      })
      .sort((a, b) => {
        const fechaA = new Date(`${a.fecha}T${a.horaInicio}`).getTime();
        const fechaB = new Date(`${b.fecha}T${b.horaInicio}`).getTime();
        return fechaB - fechaA;
      });
  });

  // partidos jugados como invitado
  solicitudesJugadasPasadas = computed(() => {
    const ahora = new Date();
    return this.misSolicitudes()
      .filter(s => {
        if (!s.turno?.fecha || !s.turno?.horaInicio) return false;
        
        const fechaHoraTurno = new Date(`${s.turno.fecha}T${s.turno.horaInicio}`);
        return s.estado === 'seleccionado' && fechaHoraTurno < ahora;
      })
      .sort((a, b) => {
        // Ordenar por fecha y hora
        const fechaA = a.turno?.fecha && a.turno?.horaInicio 
          ? new Date(`${a.turno.fecha}T${a.turno.horaInicio}`).getTime() 
          : 0;
        const fechaB = b.turno?.fecha && b.turno?.horaInicio 
          ? new Date(`${b.turno.fecha}T${b.turno.horaInicio}`).getTime() 
          : 0;
        return fechaB - fechaA;
      });
  });

  // --- Señal Computada para Estado Vacío General ---
  estaVacio = computed(() =>
    !this.isLoading() &&
    this.misSolicitudes().length === 0 &&
    this.misTurnosPropios().length === 0
  );

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.isLoading.set(true);

    forkJoin({
      me: this.homePlayerService.me(),
      solicitudes: this.reservaService.getMisReservas(),
      turnosPropios: this.turnoService.getMisTurnosPropios()
    }).subscribe({
      next: ({ me, solicitudes, turnosPropios }) => {
        this.currentUserId.set(me.id);
        this.misSolicitudes.set(solicitudes);
        this.misTurnosPropios.set(turnosPropios);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar datos de reservas:', err);
        this.notif.error('No se pudieron cargar tus reservas y solicitudes.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  // --- Manejador de Evento (Emitido por ListaSolicitudesComponent) ---
  cancelarSolicitud(solicitud: DetalleTurno): void {
    if (!confirm(`¿Estás seguro de cancelar tu solicitud para este turno?`)) return;

    this.reservaService.cancelarSolicitud(solicitud.id).subscribe({
      next: (detalleActualizado) => {
        this.notif.success('Solicitud cancelada correctamente');
        this.misSolicitudes.update(sols =>
          sols.map(s =>
            s.id === detalleActualizado.id ? detalleActualizado : s
          )
        );
      },
      error: (err) => this.notif.error(err.error?.message || 'No se pudo cancelar la solicitud'),
    });
  }
  cancelarReservaPropia(turno: Turno): void {
    if (!confirm(`¿Estás seguro de cancelar esta reserva?`)) return;

    this.turnoService.deleteTurno(turno.id).subscribe({
      next: () => {
        this.notif.success('Reserva cancelada correctamente');
        this.misTurnosPropios.update(turnos => turnos.filter(t => t.id !== turno.id));
      },
      error: (err) => this.notif.error(err.error?.message || 'No se pudo cancelar la reserva'),
    });
  }
}
