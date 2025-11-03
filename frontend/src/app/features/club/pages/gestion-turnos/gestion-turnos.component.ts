import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';
import { TurnoService, QueryTurnoDto } from '../../../../services/turno.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { TablaTurnosComponent } from './tabla-turnos/tabla-turnos';
import { TurnoView } from './tabla-turnos/tabla-turnos';
import { CanchaService } from '../../../../services/cancha.service'; 
import { CanchaSimple } from '../../../../shared/models/turno.model';

@Component({
  selector: 'app-gestion-turnos',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe, TablaTurnosComponent, FontAwesomeModule],
  providers: [TurnoService, CanchaService], 
  templateUrl: './gestion-turnos.component.html',
  styleUrls: ['./gestion-turnos.component.scss'],
})
export class GestionTurnosComponent implements OnInit {
  public turnos: TurnoView[] = [];
  public isLoading = true;
  faSpinner = faSpinner;
  private idClubActual: number | null = null;
  public fechaFiltro: string;
  public canchaFiltro: number | null = null;
  public canchasDelClub: CanchaSimple[] = [];
  public page = 1;
  public limit = 10;
  public totalItems = 0;

  constructor(
    private turnoService: TurnoService,
    private profileService: ProfileService,
    private notificationService: NotificationService,
    private canchaService: CanchaService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    this.fechaFiltro = new Date().toISOString().split('T')[0];
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.profileService.getMyProfile().subscribe({
      next: (profile) => {
        if (profile.rol === 'club' && profile.idClub) {
          this.idClubActual = profile.idClub;
          this.cargarCanchasDelClub();
          this.cargarTurnos();
        } else {
          this.notificationService.error('El usuario no está asociado a un club válido.');
          this.isLoading = false;
        }
      },
      error: (err) => {
        this.notificationService.error('Error al obtener el perfil del club:', err);
        this.isLoading = false;
      },
    });
  }

  cargarCanchasDelClub(): void {
    if (!this.idClubActual) return;
    
    this.canchaService.getCanchasByClub(this.idClubActual).subscribe({
      next: (canchas) => {
        this.canchasDelClub = canchas;
      },
      error: (err) => {
        this.notificationService.warn('No se pudieron cargar las canchas para el filtro.');
      }
    });
  }
  cargarTurnos(): void {
    this.isLoading = true;
    this.cdr.detectChanges();

    if (!this.idClubActual) {
      this.notificationService.warn('ID del club no disponible.');
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    const filtros: QueryTurnoDto = {
      idClub: this.idClubActual,
      fecha: this.fechaFiltro,
      idCancha: this.canchaFiltro || undefined, 
      page: this.page,
      limit: this.limit,
    };

    this.turnoService.searchTurnos(filtros).subscribe({
      next: (response) => {
        this.turnos = response.turnos.map((turno) => ({
          ...turno,
          isExpanded: false,
        }));
        this.totalItems = response.total; 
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
  onFilterChange(): void {
    this.page = 1;
    this.cargarTurnos();
  }

  onPageChange(newPage: number): void {
    if (newPage < 1 || (newPage > this.getTotalPages() && this.getTotalPages() > 0)) {
      return;
    }
    this.page = newPage;
    this.cargarTurnos();
  }

  getTotalPages(): number {
    return Math.ceil(this.totalItems / this.limit);
  }
  toggleDetalle(turno: TurnoView): void {
    if (!turno.id) {
      this.notificationService.error('Detalles no disponibles: ID del turno no encontrado.');
      return;
    }
    turno.isExpanded = !turno.isExpanded;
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