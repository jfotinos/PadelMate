import { Component, ChangeDetectorRef, ViewChild, OnInit } from '@angular/core';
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
import { TurnoService } from '../../../../services/turno.service';
import { ReservaService } from '../../../../services/reserva.service';
import { CreateTurnosDTO, TurnoDto } from "../../../../services/turno.service";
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
    dateClick: (arg: any) => this.onDateClick(arg.dateStr),
    dayCellClassNames: this.getDayCellClassNames.bind(this),
    height: 'auto',
    contentHeight: 180,
    aspectRatio: 4.5,
    dayMaxEvents: 1,
    selectable: true
  };

  selectedDate: string = '';
  selectedReservations: SelectedReservation[] = [];
  precio = 20;
  expandedCourts: Set<number> = new Set(); // Inicialmente todas plegadas

  // Modal para tipo de reserva
  showReservationTypeModal = false;
  pendingReservation: { court: Court; slot: Slot } | null = null;

  canchas: Court[] = [
    //   {
    //     id: 1,
    //     name: 'Cancha 1',
    //     price: 20,
    //     slots: this.generateTimeSlots()
    //   },
    //   {
    //     id: 2,
    //     name: 'Cancha 2',
    //     price: 25,
    //     slots: this.generateTimeSlots()
    //   },
    //   {
    //     id: 3,
    //     name: 'Cancha 3',
    //     price: 30,
    //     slots: this.generateTimeSlots()
    //   }
  ];

  constructor(
    private cdr: ChangeDetectorRef,
    private turnoService: TurnoService,
    private reservaService: ReservaService,
    private authService: AuthService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.loadTurnos();
  }

  private loadTurnos(): void {
    this.turnoService.getAllTurnos().subscribe({
      next: (turnos) => {
        this.turnos = turnos;
        this.updateCalendarEvents();

      },
      error: (err) => {
        console.error('Error cargando turnos:', err);
        this.notificationService.error('Error al cargar turnos');
      }
    });
  }

  private generateTimeSlots(): Slot[] {
    const slots: Slot[] = [];
    for (let hour = 10; hour <= 22; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00 - ${(hour + 1).toString().padStart(2, '0')}:00`;
      slots.push({ time, reserved: false });
    }
    return slots;
  }

  private updateCalendarEvents(): void {

    this.cdr.detectChanges();
  }

  private updateReservedSlots(): void {
    this.canchas.forEach(cancha => {
      cancha.slots.forEach(slot => {
        slot.reserved = false;
        delete slot.eventId;
      });

      this.turnos.forEach(turno => {
        if (turno.idCancha === cancha.id) {
          const time = `${turno.horaInicio} - ${turno.horaFin}`;
          const slot = cancha.slots.find(s => s.time === time);
          if (slot) {
            slot.reserved = true;
            slot.eventId = turno.id;
          }
        }
      });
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

  onDateClick(dateStr: string): void {
    // Convertir la fecha a formato YYYY-MM-DD
    const date = new Date(dateStr);
    this.selectedDate = date.toISOString().split('T')[0];

    const getTurnos = [
      { id_club: 1, id_cancha: 1, fecha: "2025-10-13", hora_inicio: "08:00:00", hora_fin: "09:00:00", estado: "Disponible" },
      { id_club: 1, id_cancha: 1, fecha: "2025-10-13", hora_inicio: "09:00:00", hora_fin: "10:00:00", estado: "Reservado" },
      { id_club: 1, id_cancha: 1, fecha: "2025-10-13", hora_inicio: "10:00:00", hora_fin: "11:00:00", estado: "Disponible" },
      { id_club: 1, id_cancha: 2, fecha: "2025-10-13", hora_inicio: "08:00:00", hora_fin: "09:00:00", estado: "Reservado" },
      { id_club: 1, id_cancha: 2, fecha: "2025-10-13", hora_inicio: "09:00:00", hora_fin: "10:00:00", estado: "Disponible" },
      { id_club: 1, id_cancha: 2, fecha: "2025-10-13", hora_inicio: "10:00:00", hora_fin: "11:00:00", estado: "Reservado" }
    ];
    const canchaIds = Array.from(new Set(getTurnos.map(t => t.id_cancha)));

    // Generamos el array de canchas
    this.canchas = canchaIds.map(canchaId => {
      const turnosCancha = getTurnos.filter(t => t.id_cancha === canchaId);

      const slots = turnosCancha.map(t => ({
        time: `${t.hora_inicio.slice(0, 5)} - ${t.hora_fin.slice(0, 5)}`,
        reserved: t.estado == "Disponible" ? true : false
      }));

      // Hardcodeamos el precio según el id de la cancha (puedes ajustar esto)
      let price = 20;
      if (canchaId === 2) price = 25;
      if (canchaId === 3) price = 30;

      return {
        id: canchaId,
        name: `Cancha ${canchaId}`,
        price,
        slots
      };
    });


    console.log("Array canchas", this.canchas);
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
}
