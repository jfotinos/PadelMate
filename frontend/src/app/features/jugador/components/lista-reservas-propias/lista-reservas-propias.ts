import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Turno, DetalleTurno } from '../../../../shared/models/turno.model';
import { SolicitudesTurnoModalComponent } from '../solicitudes-turno-modal/solicitudes-turno-modal';
import { ReservaService } from '../../../../services/reserva.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { TurnoEventsService } from '../../../../core/services/turno-events.service';

@Component({
  selector: 'app-lista-reservas-propias',
  standalone: true,
  imports: [CommonModule, DatePipe, SolicitudesTurnoModalComponent],
  templateUrl: './lista-reservas-propias.html',
  styleUrls: ['./lista-reservas-propias.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaReservasPropiasComponent {
  private reservaService = inject(ReservaService);
  private notif = inject(NotificationService);
  private turnoEvents = inject(TurnoEventsService);

  @Input() reservasFuturas: Turno[] = [];
  @Input() reservasPasadas: Turno[] = [];
  @Input() solicitudesJugadas: DetalleTurno[] = [];
  @Input() isLoading: boolean = false;
  @Input() currentUserId: number = 0; // ID del usuario actual para verificar si es owner
  @Output() cancelarReserva = new EventEmitter<Turno>();
  @Output() solicitudActualizada = new EventEmitter<void>(); // Para recargar datos después de aceptar/rechazar

  modalVisible = signal(false);
  solicitudesModal = signal<DetalleTurno[]>([]);
  turnoActual = signal<Turno | null>(null);
  cargandoSolicitudes = signal(false);
  procesandoAccion = signal(false);

  onCancelar(reserva: Turno): void {
    this.cancelarReserva.emit(reserva);
  }

  verSolicitudes(turno: Turno): void {
    this.cargandoSolicitudes.set(true);
    this.modalVisible.set(true);
    this.turnoActual.set(turno);
    
    this.reservaService.getDetallesByTurno(turno.id).subscribe({
      next: (solicitudes) => {
        this.solicitudesModal.set(solicitudes);
        this.cargandoSolicitudes.set(false);
      },
      error: (err) => {
        console.error('Error al cargar solicitudes:', err);
        this.solicitudesModal.set([]);
        this.cargandoSolicitudes.set(false);
        this.notif.error('No se pudieron cargar las solicitudes');
      }
    });
  }

  aceptarSolicitud(solicitudId: number): void {
    this.procesandoAccion.set(true);
    
    this.reservaService.aceptarSolicitud(solicitudId).subscribe({
      next: (solicitudActualizada) => {
        this.notif.success('Jugador aceptado correctamente');
        this.solicitudesModal.update(sols => 
          sols.map(s => s.id === solicitudId ? solicitudActualizada : s)
        );
        this.procesandoAccion.set(false);
        this.solicitudActualizada.emit();

        const turno = this.turnoActual();
        if (turno) {
          this.turnoEvents.notificarSolicitudActualizada(turno.id);
        }
      },
      error: (err) => {
        console.error('Error al aceptar solicitud:', err);
        this.notif.error(err.error?.message || 'No se pudo aceptar la solicitud');
        this.procesandoAccion.set(false);
      }
    });
  }

  rechazarSolicitud(solicitudId: number): void {
    this.procesandoAccion.set(true);
    
    this.reservaService.rechazarSolicitud(solicitudId).subscribe({
      next: (solicitudActualizada) => {
        this.notif.success('Jugador rechazado');
        this.solicitudesModal.update(sols => 
          sols.map(s => s.id === solicitudId ? solicitudActualizada : s)
        );
        this.procesandoAccion.set(false);
        this.solicitudActualizada.emit();

        const turno = this.turnoActual();
        if (turno) {
          this.turnoEvents.notificarSolicitudActualizada(turno.id);
        }
      },
      error: (err) => {
        console.error('Error al rechazar solicitud:', err);
        this.notif.error(err.error?.message || 'No se pudo rechazar la solicitud');
        this.procesandoAccion.set(false);
      }
    });
  }

  cerrarModal(): void {
    this.modalVisible.set(false);
    this.solicitudesModal.set([]);
    this.turnoActual.set(null);
  }

  get isOwner(): boolean {
    const turno = this.turnoActual();
    return turno?.owner?.id === this.currentUserId;
  }

  getTipoClase(tipo: string): string {
    return tipo === 'abierto' ? 'abierto' : 'cerrado';
  }

  getTipoTexto(tipo: string): string {
    return tipo === 'abierto' ? 'Turno Abierto' : 'Turno Cerrado';
  }
}
