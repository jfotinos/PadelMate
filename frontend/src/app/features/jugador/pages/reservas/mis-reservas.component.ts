import { Component, OnInit, inject, signal, ChangeDetectionStrategy, computed } from '@angular/core';
import { DatePipe, CommonModule } from '@angular/common';
import { NotificationService } from '../../../../core/services/notification.service';
import { DetalleTurno, Turno } from '../../../../shared/models/turno.model';
import { ReservaService } from '../../../../services/reserva.service';
import { TurnoService } from '../../../../services/turno.service';
import { forkJoin } from 'rxjs';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'; // <--- 1. Importa esto
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

import { ListaSolicitudesComponent } from '../../components/lista-solicitudes/lista-solicitudes';
import { ListaReservasPropiasComponent } from '../../components/lista-reservas-propias/lista-reservas-propias';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.scss'],
  standalone: true,
  imports: [CommonModule, DatePipe, ListaSolicitudesComponent, ListaReservasPropiasComponent, FontAwesomeModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MisReservasComponent implements OnInit {

  faSpinner = faSpinner;
  // --- Inyecciones ---
  private notif = inject(NotificationService);
  private reservaService = inject(ReservaService);
  private turnoService = inject(TurnoService);

  // --- Señales de Datos Crudos ---
  misSolicitudes = signal<DetalleTurno[]>([]);
  misTurnosPropios = signal<Turno[]>([]);
  isLoading = signal(true);

  // --- Señales Computadas (Filtrado de Solicitudes) ---
  solicitudesPendientes = computed(() =>
    this.misSolicitudes().filter(s => s.estado === 'disponible')
  );
  solicitudesConfirmadas = computed(() =>
    this.misSolicitudes().filter(s =>
      s.estado === 'seleccionado' &&
      (s.turno && new Date(s.turno.fecha) >= new Date()) // Solo futuras confirmadas
    )
  );
  solicitudesHistorial = computed(() =>
    this.misSolicitudes().filter(s =>
      s.estado === 'cancelado' ||
      (s.turno && new Date(s.turno.fecha) < new Date()) // Canceladas o ya pasadas
    )
  );

  // --- Señales Computadas (Filtrado de Turnos Propios) ---
  turnosPropiosFuturos = computed(() =>
    this.misTurnosPropios().filter(t => new Date(t.fecha) >= new Date())
  );
  turnosPropiosPasados = computed(() =>
    this.misTurnosPropios().filter(t => new Date(t.fecha) < new Date())
  );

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
      solicitudes: this.reservaService.getMisReservas(),
      turnosPropios: this.turnoService.getMisTurnosPropios()
    }).subscribe({
      next: ({ solicitudes, turnosPropios }) => {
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
