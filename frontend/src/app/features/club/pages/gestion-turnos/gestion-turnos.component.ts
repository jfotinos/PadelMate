import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { TurnoService } from '../../../../services/turno.service';
import { ReservaService } from '../../../../services/reserva.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { TablaTurnosComponent } from './tabla-turnos/tabla-turnos';
import { TurnoView } from './tabla-turnos/tabla-turnos';

// Imports del Plan B
import { ClubService } from '../../../canchas/components/services/clubes.service';
import { forkJoin, of } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
// 1. IMPORTAMOS EL MODELO DE CANCHA
import { CanchasService } from '../../../canchas/components/services/canchas.service';


@Component({
  selector: 'app-gestion-turnos',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, TablaTurnosComponent, FontAwesomeModule],
  providers: [TurnoService, ReservaService],
  templateUrl: './gestion-turnos.component.html',
  styleUrl: './gestion-turnos.component.scss'
})
export class GestionTurnosComponent implements OnInit {

  public turnos: TurnoView[] = [];
  public fechaFiltro: string;
  private idClubActual: number | null = null;
  public isLoading = true;
  faSpinner = faSpinner;

  // 2. AÑADIMOS PROPIEDADES PARA EL NUEVO FILTRO
  public canchas: CanchasService[] = []; // Para guardar la lista de canchas del club
  public canchaFiltro: number | string = 'todas'; // Para el ngModel del <select>

  constructor(
    private turnoService: TurnoService,
    private reservaService: ReservaService,
    private profileService: ProfileService,
    private notificationService: NotificationService,
    private clubService: ClubService,
    private cdr: ChangeDetectorRef
  ) {
    this.fechaFiltro = new Date().toISOString().split('T')[0];
  }

  ngOnInit(): void {
    // 3. Modificamos ngOnInit:
    //    Primero obtenemos el perfil...
    this.profileService.getMyProfile().subscribe({
      next: (profile) => {
        if (profile.rol === 'club' && profile.idClub) {
          this.idClubActual = profile.idClub;
          // ...y LUEGO cargamos las canchas (que a su vez llamará a cargarTurnos)
          this.cargarCanchasDelClub();
        } else {
         this.notificationService.error('El usuario no está asociado a un club válido.');
         this.isLoading = false;
         this.cdr.detectChanges();
        }
      },
      error: (err) => {
        this.notificationService.error('Error al obtener el perfil del club:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  /**
   * 4. NUEVA FUNCIÓN: Carga las canchas del club UNA SOLA VEZ.
   * Al terminar, llama a cargarTurnos() para la carga inicial.
   */
  cargarCanchasDelClub(): void {
    if (!this.idClubActual) return;

    this.(this.idClubActual).subscribe({
      next: (canchas) => {
        this.canchas = canchas; // Guardamos la lista para el dropdown
        this.cargarTurnos(); // Llamamos a cargar turnos por primera vez
      },
      error: (err) => {
        this.notificationService.error('Error al cargar las canchas del club.');
        this.isLoading = false; // Detenemos el spinner si las canchas fallan
        this.cdr.detectChanges();
      }
    });
  }

  /**
   * 5. MODIFICAMOS cargarTurnos() para que use AMBOS filtros.
   */
  cargarTurnos(): void {
    this.isLoading = true;
    this.cdr.detectChanges();

    if (!this.idClubActual || !this.fechaFiltro || !this.canchas) {
      this.notificationService.warn('Faltan datos (club, fecha o canchas) para cargar turnos.');
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    const fecha = this.fechaFiltro;
    let observablesDeTurnos = [];

    // --- ¡AQUÍ ESTÁ LA NUEVA LÓGICA DE FILTRADO! ---
    if (this.canchaFiltro === 'todas') {
      // Opción 1: El usuario quiere "Todas las canchas"
      // Hacemos el forkJoin (Plan B) con la lista que ya tenemos.
      observablesDeTurnos = this.canchas.map(cancha =>
        this.turnoService.getTurnosByCanchaYFecha(cancha.id, fecha).pipe(
          catchError(err => {
            console.error(`Error cargando turnos para cancha ${cancha.id}:`, err);
            return of([]);
          })
        )
      );
    } else {
      // Opción 2: El usuario eligió UNA cancha específica
      // Hacemos UNA SOLA llamada a la API.
      const idCanchaSeleccionada = this.canchaFiltro as number;
      observablesDeTurnos = [
        this.turnoService.getTurnosByCanchaYFecha(idCanchaSeleccionada, fecha).pipe(
          catchError(err => {
            console.error(`Error cargando turnos para cancha ${idCanchaSeleccionada}:`, err);
            return of([]);
          })
        )
      ];
    }
    // ------------------------------------------------

    // Si no hay nada que buscar (ej. el club no tiene canchas y se eligió 'todas')
    if (observablesDeTurnos.length === 0) {
      this.turnos = [];
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    // El resto de la lógica (forkJoin) funciona igual para AMBOS casos
    forkJoin(observablesDeTurnos).pipe(
      map(arraysDeTurnos => arraysDeTurnos.flat())
    ).subscribe({
      next: (turnosCompletos) => {
        this.turnos = turnosCompletos
          .map(turno => ({ ...turno, isExpanded: false, detalles: undefined }))
          .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio)); // (Bonus: ordenamos por hora)

        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.notificationService.error('Error al cargar la lista de turnos', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // ... (El resto de las funciones: toggleDetalle y cancelarTurno NO CAMBIAN) ...
  toggleDetalle(turno: TurnoView): void {
    console.log('TURNO CLICKEADO:', turno);
    if (!turno.id) {
      console.error('Este turno no tiene un ID. No se pueden cargar los detalles.');
      // Opcionalmente, mostrar una notificación al usuario
      // this.notificationService.warn('No se pueden cargar los detalles para este turno.');
      return; // Detenemos la ejecución de la función
    }
    turno.isExpanded = !turno.isExpanded;

    if (turno.isExpanded && !turno.detalles) {
      turno.isLoadingDetalle = true;
      this.reservaService.getDetallesByTurno(turno.id).subscribe({
        next: (detalles) => {
          turno.detalles = detalles;
          turno.isLoadingDetalle = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.notificationService.error('Error al cargar detalle del turno:', err);
          turno.isLoadingDetalle = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  cancelarTurno(turnoId: number): void {
    if (!confirm('¿Estás seguro de que deseas cancelar (eliminar) este turno?')) {
      return;
    }

    this.turnoService.deleteTurno(turnoId).subscribe({
      next: () => {
        this.notificationService.success(`Turno ${turnoId} eliminado`);
        this.cargarTurnos();
      },
      error: (err) => {
        this.notificationService.error(`Error al eliminar el turno ${turnoId}:`, err);
      }
    });
  }
}
