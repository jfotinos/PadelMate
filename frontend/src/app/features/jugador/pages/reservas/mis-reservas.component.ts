import { Component, OnInit, inject, signal, ChangeDetectionStrategy, computed } from '@angular/core';
import { DatePipe, CommonModule } from '@angular/common';
import { NotificationService } from '../../../../core/services/notification.service';
import { DetalleTurno, Turno } from '../../../../shared/models/turno.model';
import { ReservaService } from '../../../../services/reserva.service';
import { TurnoService } from '../../../../services/turno.service';
import { forkJoin } from 'rxjs';
import { ListaSolicitudesComponent } from '../../components/lista-solicitudes/lista-solicitudes';
import { ListaReservasPropiasComponent } from '../../components/lista-reservas-propias/lista-reservas-propias';

@Component({
  selector: 'app-mis-reservas',
  templateUrl: './mis-reservas.component.html',
  styleUrls: ['./mis-reservas.component.scss'],
  standalone: true,
  imports: [CommonModule, DatePipe, ListaSolicitudesComponent, ListaReservasPropiasComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MisReservasComponent implements OnInit {

  private notif = inject(NotificationService);
  private reservaService = inject(ReservaService);
  private turnoService = inject(TurnoService);

  misSolicitudes = signal<DetalleTurno[]>([]);
  misTurnosPropios = signal<Turno[]>([]);
  isLoading = signal(true);

  // --- Señales Computadas (Solicitudes) ---
  solicitudesPendientes = computed(() =>
    this.misSolicitudes().filter(s => s.estado === 'disponible')
  );
  solicitudesConfirmadas = computed(() =>
    this.misSolicitudes().filter(s => s.estado === 'seleccionado' && (s.turno && new Date(s.turno.fecha) >= new Date())
)
  );
  solicitudesHistorial = computed(() =>
    this.misSolicitudes().filter(s => s.estado === 'cancelado' || (s.turno && new Date(s.turno.fecha) < new Date())
) // <-- Canceladas o pasadas
  );

  // --- Señales Computadas (Turnos Propios) ---
  turnosPropiosFuturos = computed(() =>
    this.misTurnosPropios().filter(t => new Date(t.fecha) >= new Date())
  );
  turnosPropiosPasados = computed(() =>
    this.misTurnosPropios().filter(t => new Date(t.fecha) < new Date())
  );

  // --- Señal Computada para Estado Vacío ---
  estaVacio = computed(() =>
    !this.isLoading() &&
    this.misSolicitudes().length === 0 &&
    this.misTurnosPropios().length === 0
  );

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
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.isLoading.set(true);

    forkJoin({
      solicitudes: this.reservaService.getMisReservas(),
      turnosPropios: this.turnoService.getMisTurnosPropios()
    }).subscribe({
      next: ({ solicitudes, turnosPropios }) => {
        // Carga de solicitudes
        solicitudes.sort((a, b) => new Date(b.fechaSolicitud).getTime() - new Date(a.fechaSolicitud).getTime());
        this.misSolicitudes.set(solicitudes);

        // Carga de reservas propias
        turnosPropios.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
        this.misTurnosPropios.set(turnosPropios);

        this.isLoading.set(false);
  //   // Obtener id jugador actual
  //   this.http.get<{ id: number }>('/api/player/usuario').subscribe({
  //     next: (jugador) => {
  //       console.log('Jugador obtenido:', jugador);
  //       this.idJugador.set(jugador.id);
  //       if (this.idJugador()) {
  //         console.log('Cargando solicitudes para jugador ID:', this.idJugador());
  //         this.cargarMisSolicitudes();
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Error al obtener usuario:', err);
  //       this.notif.error('No se pudo obtener tu información');
  //     }
  //   });
  // }

  // cargarMisSolicitudes(): void {
  //   this.cargandoSolicitudes.set(true);
  //   this.turnoService.getMisSolicitudes(this.idJugador()).subscribe({
  //     next: (solicitudes) => {
  //       console.log('Solicitudes recibidas del backend:', solicitudes);
  //       console.log('Total de solicitudes:', solicitudes.length);
  //       this.misSolicitudes.set(solicitudes);
  //       console.log('Solicitudes guardadas en signal:', this.misSolicitudes());
  //       console.log('Solicitudes activas (computed):', this.solicitudesActivas());
  //       this.cargandoSolicitudes.set(false);
      },
      error: (err) => {
        console.error('Error al cargar datos de reservas:', err);
        this.notif.error('No se pudieron cargar tus reservas y solicitudes.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  // --- Manejador de Evento (Solicitud) ---
  cancelarSolicitud(solicitud: DetalleTurno): void {
    if (!confirm(`¿Estás seguro de cancelar tu solicitud para este turno?`)) return;

    this.reservaService.cancelarSolicitud(solicitud.id).subscribe({
      next: () => {
        this.notif.success('Solicitud cancelada correctamente');
        // Actualiza la señal localmente
        this.misSolicitudes.update(sols =>
          sols.map(s =>
            s.id === solicitud.id ? { ...s, estado: 'cancelado' } : s
          )
        );
      },
      error: (err) => this.notif.error(err.error?.message || 'No se pudo cancelar la solicitud'),
    });
  }

  // --- Manejador de Evento (Reserva Propia) ---
  cancelarReservaPropia(turno: Turno): void {
    if (!confirm(`¿Estás seguro de cancelar esta reserva?`)) return;

    this.turnoService.deleteTurno(turno.id).subscribe({
      next: () => {
        this.notif.success('Reserva cancelada correctamente');
        // Quita el turno de la lista local
        this.misTurnosPropios.update(turnos => turnos.filter(t => t.id !== turno.id));
      },
      error: (err) => this.notif.error(err.error?.message || 'No se pudo cancelar la reserva'),
    });
  }
}
