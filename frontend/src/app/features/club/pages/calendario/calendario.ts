import { Component, ChangeDetectorRef, ViewChild, OnInit } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { ReservationTypeModalComponent } from '../../../../shared/components/modal/reservation-type-modal.component';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { TurnoService } from '../../../../services/turno.service';
import { ReservaService } from '../../../../services/reserva.service';
import { CreateTurnosDTO, TurnoDto, GetAllTurnosDTO, TurnoResponseDTO } from "../../../../services/turno.service";
import { ActivatedRoute } from '@angular/router';

interface Slot {
  time: string;
  reserved: boolean;
  eventId?: number;
}

interface Court {
  id: number;
  name: string;
  slots: Slot[];
  price: number;
}

interface Reservation {
  id: number;
  courtId: number;
  date: string;
  time: string;
  title: string;
}

interface SelectedReservation {
  court: Court;
  date: string;
  time: string;
  tipo?: 'abierto' | 'cerrado';
}

@Component({
  selector: 'app-calendario',
  imports: [CommonModule, FormsModule, FullCalendarModule, ReservationTypeModalComponent],
  templateUrl: './calendario.html',
  styleUrl: './calendario.scss'
})
export class Calendario implements OnInit {
  @ViewChild('calendar') calendar: FullCalendarComponent | undefined;

  idClubSeleccionado: number | null = null;

  // Turnos cargados desde el backend
  private turnos: any[] = [];

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    headerToolbar: {
      left: 'prev',
      center: 'title',
      right: 'next'
    },
    footerToolbar: {
      left: 'today',
      center: '',
      right: ''
    },
    plugins: [dayGridPlugin, interactionPlugin],
    events: [],
    dateClick: (arg: any) => {
      if (arg.dateStr < new Date().toISOString().split('T')[0]) {
        this.notificationService.error('No se pueden seleccionar fechas pasadas.');
        return;
      }
      this.selectedDate = arg.dateStr;
      console.log("idClubSeleccionado", this.idClubSeleccionado);

      //Fuerzo a FullCalendar a volver a renderizar los días para actualizar las clases CSS
      this.calendar?.getApi().render();
      this.onDateClick(arg.dateStr);
    },
    dayCellClassNames: this.getDayCellClassNames.bind(this),
    height: 'auto',
    contentHeight: 180,
    aspectRatio: 4.5,
    dayMaxEvents: 1,
    selectable: true
  };

  selectedDate: string = new Date().toISOString().split('T')[0];
  selectedReservations: SelectedReservation[] = [];
  precio = 20;
  expandedCourts: Set<number> = new Set(); // Inicialmente todas plegadas

  // Modal para tipo de reserva
  showReservationTypeModal = false;
  pendingReservation: { court: Court; slot: Slot } | null = null;

  canchas: Court[] = [];

  constructor(
    private cdr: ChangeDetectorRef,
    private turnoService: TurnoService,
    private reservaService: ReservaService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private route: ActivatedRoute,
    private profileService: ProfileService
  ) { }

  ngOnInit(): void {
    // Primero obtenemos el perfil del usuario para obtener el idClub real
    this.profileService.getMyProfile().subscribe({
      next: (profile) => {
        if (profile.rol === 'club' && profile.idClub) {
          this.idClubSeleccionado = profile.idClub;
          console.log('Club ID from profile:', this.idClubSeleccionado);
        } else {
          // Si es jugador, usamos el parámetro de la ruta
          this.route.params.subscribe(params => {
            this.idClubSeleccionado = +params['idClub'];
            console.log('Club ID from route params:', this.idClubSeleccionado);
          });
        }
      },
      error: (err) => {
        console.error('Error loading profile:', err);
        this.route.params.subscribe(params => {
          this.idClubSeleccionado = +params['idClub'];
        });
      }
    });
  }

  getDayCellClassNames(arg: any): string[] {
    const dateStr = arg.date.toISOString().split('T')[0];

    const classNames = [];
    if (dateStr === this.selectedDate) {
      classNames.push('selected-day');
    }
    return classNames;
  }

  async onDateClick(dateStr: string) {
    // 1️⃣ Actualizo la fecha seleccionada de inmediato
    this.selectedDate = dateStr;

    // 2️⃣ FullCalendar se renderiza con la clase .selected-day inmediatamente
    //    (gracias a dayCellClassNames)

    try {
      if (this.idClubSeleccionado === null) {
        throw new Error('ID de club no seleccionado.');
      }
      const { canchas, turnosDTO } = await this.fetchTurnosYGenerarCanchas(
        this.turnoService,
        this.idClubSeleccionado,
        this.selectedDate
      );

      this.canchas = canchas;
      this.turnos = turnosDTO;
      console.log('Canchas cargadas para la fecha', this.selectedDate, this.canchas);

    } catch (err) {
      console.error('Error al cargar turnos', err);
    }
  }

  updateSlotsAvailability(date: string): void {
    this.canchas.forEach(cancha => {
      cancha.slots.forEach(slot => {
        slot.reserved = false;
      });
    });

    const turnosForDate = this.turnos.filter(
      t => t.fecha === date
    );

    turnosForDate.forEach(turno => {
      const court = this.canchas.find(c => c.id === turno.idCancha);
      if (court) {
        // Formatear el tiempo sin segundos para coincidir con slot.time
        const time = `${turno.horaInicio.substring(0, 5)} - ${turno.horaFin.substring(0, 5)}`;
        const slot = court.slots.find(s => s.time === time);
        if (slot) {
          slot.reserved = true;
        }
      }
    });
  }

  onSlotClick(court: Court, slot: Slot): void {
    if (!slot.reserved) {
      const existingIndex = this.selectedReservations.findIndex(r => r.court.id === court.id && r.date === this.selectedDate && r.time === slot.time);
      if (existingIndex >= 0) {
        this.selectedReservations.splice(existingIndex, 1);
      } else {
        // Mostrar modal para elegir tipo de reserva
        this.pendingReservation = { court, slot };
        this.showReservationTypeModal = true;
      }
      this.cdr.detectChanges();
    }
  }

  onReservationTypeSelected(tipo: 'abierto' | 'cerrado'): void {
    if (this.pendingReservation) {
      const { court, slot } = this.pendingReservation;
      this.selectedReservations.push({
        court,
        date: this.selectedDate,
        time: slot.time,
        tipo
      });
      this.pendingReservation = null;
      this.cdr.detectChanges();
    }
  }

  onModalClosed(): void {
    this.showReservationTypeModal = false;
    this.pendingReservation = null;
  }

  async confirmarReserva(): Promise<void> {

    if (this.selectedReservations.length > 0) {
      const result: CreateTurnosDTO = {
        turnos: this.selectedReservations.map(res => {
          const [horaInicio, horaFin] = res.time.split(' - ').map(t => t + ':00');
          return {
            idCancha: res.court.id,
            fecha: res.date,
            horaInicio,
            horaFin,
            tipo: res.tipo,
            slotsTotal: 4
          } as TurnoDto;
        })
      };

      console.log('Datos para enviar al backend:', result);
      await this.turnoService.createTurno(result).then(() => {
        this.notificationService.success('Reservas creadas con éxito.')
        this.selectedReservations = [];

      }).catch((error: any) => {
        console.error('Error al crear reservas:', error);
        this.notificationService.error('Error al crear reservas.');
      });

      const { canchas, turnosDTO } = await this.fetchTurnosYGenerarCanchas(
        this.turnoService,
        1,
        this.selectedDate
      );

      this.canchas = canchas;

      console.log('Array canchas', this.canchas);
      console.log('DTO para crear turnos', turnosDTO);

    } else {
      this.notificationService.warn('Por favor, selecciona al menos una fecha, cancha y hora.');
    }
  }

  toggleCourt(courtId: number): void {
    if (this.expandedCourts.has(courtId)) {
      this.expandedCourts.delete(courtId);
    } else {
      this.expandedCourts.add(courtId);
    }
    this.cdr.detectChanges();
  }

  isSelected(court: Court, slot: Slot): boolean {
    return this.selectedReservations.some(r => r.court.id === court.id && r.date === this.selectedDate && r.time === slot.time);
  }

  getTotalPrice(): number {
    return this.selectedReservations.reduce((sum, res) => sum + res.court.price, 0);
  }

  getPrecioCancha(courtName: string): number {
    const court = this.canchas.find(c => c.name === courtName);
    return court ? court.price : this.precio;
  }

  async fetchTurnosYGenerarCanchas(
    turnoService: any, // tu servicio
    idClub: number,
    fecha: string
  ): Promise<{ canchas: Court[]; turnosDTO: TurnoDto[] }> {
    try {
      // Obtener turnos del backend
      const getTurnos: GetAllTurnosDTO = await firstValueFrom(
        turnoService.getAllTurnos(idClub, fecha)
      );

      // Filtrar por fecha (si backend no lo hace)
      const turnosFiltrados: TurnoResponseDTO[] = getTurnos.filter(
        (t: TurnoResponseDTO) => t.fecha === fecha
      );

      // IDs únicos de canchas
      const canchaIds: number[] = Array.from(
        new Set(turnosFiltrados.map((t: TurnoResponseDTO) => t.id_cancha))
      );

      // Generar array de canchas con slots
      const canchas: Court[] = canchaIds.map((canchaId: number) => {
        const turnosCancha: TurnoResponseDTO[] = turnosFiltrados.filter(
          (t: TurnoResponseDTO) => t.id_cancha === canchaId
        );

        const slots: Slot[] = turnosCancha.map((t: TurnoResponseDTO) => ({
          time: `${t.hora_inicio.slice(0, 5)} - ${t.hora_fin.slice(0, 5)}`,
          reserved: t.estado !== 'Disponible', // true si está reservado
        }));

        // Precio hardcodeado según idCancha
        let price = 20;
        if (canchaId === 2) price = 25;
        if (canchaId === 3) price = 30;

        return {
          id: canchaId,
          name: `Cancha ${canchaId}`,
          price,
          slots,
        };
      });

      // Generar DTO para crear turnos
      const turnosDTO: TurnoDto[] = turnosFiltrados.map((t: TurnoResponseDTO) => ({
        idCancha: t.id_cancha,
        fecha: t.fecha,
        horaInicio: t.hora_inicio,
        horaFin: t.hora_fin,
        tipo: t.estado === 'Disponible' ? 'abierto' : 'cerrado',
        slotsTotal: canchas.find(c => c.id === t.id_cancha)?.slots.length ?? 0,
      }));

      return { canchas, turnosDTO };
    } catch (err) {
      console.error('Error al obtener turnos', err);
      return { canchas: [], turnosDTO: [] };
    }
  }

  onReservarDesdeCard(idClub: number): void {
    console.log('ID recibido desde CanchaCard:', idClub);
    // Podés hacer lo que necesites con el ID, por ejemplo:
    this.onDateClick(this.selectedDate); // o abrir un modal, o lo que quieras
  }

}
