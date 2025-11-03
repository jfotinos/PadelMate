import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { TurnoService } from '../../../../services/turno.service';
import { ReservaService } from '../../../../services/reserva.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { TablaTurnosComponent } from './tabla-turnos/tabla-turnos';
import { TurnoView } from './tabla-turnos/tabla-turnos';


@Component({
  selector: 'app-gestion-turnos',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, TablaTurnosComponent, FontAwesomeModule],
  providers: [TurnoService, ReservaService],
  templateUrl: './gestion-turnos.component.html',
  styleUrl: './gestion-turnos.component.scss',
})
export class GestionTurnosComponent implements OnInit {
  public turnos: TurnoView[] = [];
  public fechaFiltro: string;
  private idClubActual: number | null = null;
  public isLoading = true;
  faSpinner = faSpinner;

  constructor(
    private turnoService: TurnoService,
    private reservaService: ReservaService,
    private profileService: ProfileService,
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    this.fechaFiltro = new Date().toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.profileService.getMyProfile().subscribe({
      next: (profile) => {
        if (profile.rol === 'club' && profile.idClub) {
          this.idClubActual = profile.idClub;
          // Llama a cargarTurnos directamente
          this.cargarTurnos();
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
      },
    });
  }

  cargarTurnos(): void {
    this.isLoading = true;
    this.cdr.detectChanges();

    if (!this.idClubActual || !this.fechaFiltro) {
      this.notificationService.warn('ID del club o fecha no disponibles.');
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    // Usamos el endpoint original
    this.turnoService.getAllTurnos(this.idClubActual, this.fechaFiltro).subscribe({
      next: (data) => {
        this.turnos = data.map((turno) => ({ ...turno, isExpanded: false, detalles: undefined }));
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.notificationService.error('Error al cargar los turnos:', err);
        this.isLoading = false;
        this.cdr.detectChanges();
      },
    });
  }

  navigateToNewTurno(): void {
    if (this.idClubActual === null) {
      this.notificationService.warn('El ID del club no está cargado. Intente recargar la página.');
      return;
    }
    this.router.navigate(['/canchas/reserva', this.idClubActual]);
  }


  toggleDetalle(turno: TurnoView): void {
    console.log('TURNO CLICKEADO:', turno);

    if (!turno.id) {
      console.error('Error: El turno no contiene un ID. Imposible cargar detalles.');
      this.notificationService.error('Detalles no disponibles: ID del turno no encontrado.');
      return;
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
          this.notificationService.error('Error al cargar detalle del turno.');
          turno.isLoadingDetalle = false;
          this.cdr.detectChanges();
        },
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
      },
    });
  }


}
