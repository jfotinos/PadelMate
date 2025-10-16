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
      left: 'prev,next today',
      center: 'title',
      right: ''
    },
    plugins: [dayGridPlugin, interactionPlugin],
    events: [],
    dateClick: (arg) => this.onDateClick(arg.dateStr),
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
    {
      id: 1,
      name: 'Cancha 1',
      price: 20,
      slots: this.generateTimeSlots()
    },
    {
      id: 2,
      name: 'Cancha 2',
      price: 25,
      slots: this.generateTimeSlots()
    },
    {
      id: 3,
      name: 'Cancha 3',
      price: 30,
      slots: this.generateTimeSlots()
    }
  ];

  constructor(
    private cdr: ChangeDetectorRef,
    private turnoService: TurnoService,
    private reservaService: ReservaService,
    private authService: AuthService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadTurnos();
  }

  private loadTurnos(): void {
    this.turnoService.getAllTurnos().subscribe({
      next: (turnos) => {
        this.turnos = turnos;
        this.updateCalendarEvents();
        // No marcar slots inicialmente, solo cuando se selecciona fecha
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
    // No mostrar eventos en el calendario, solo manejar reservas en la tabla de horarios
    this.calendarOptions.events = [];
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
    this.updateSlotsAvailability(this.selectedDate);

    this.canchas = [...this.canchas];
    // Usar la API del calendario para seleccionar el día y aplicar estilos inmediatamente
    setTimeout(() => {
      if (this.calendar) {
        this.calendar.getApi().select(dateStr);
      }
    }, 0);
    this.cdr.detectChanges();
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

  confirmarReserva(): void {
    if (this.selectedReservations.length > 0) {
      // Crear turnos en el backend
      const turnoPromises = this.selectedReservations.map(res => {
        const [horaInicio, horaFin] = res.time.split(' - ');
        const dto = {
          idCancha: res.court.id,
          fecha: res.date,
          horaInicio,
          horaFin,
          tipo: res.tipo,
          slotsTotal: res.tipo === 'abierto' ? 4 : 1 // Ejemplo: 4 slots para abierto, 1 para cerrado
        };
        return this.turnoService.createTurno(dto).toPromise();
      });

      Promise.all(turnoPromises).then(() => {
        this.notificationService.success(`¡Reservas confirmadas exitosamente! Se crearon ${this.selectedReservations.length} turno(s).`);
        this.selectedReservations = [];
        this.loadTurnos(); // Recargar turnos para actualizar la vista
        // Forzar actualización de slots después de recargar turnos
        if (this.selectedDate) {
          this.updateSlotsAvailability(this.selectedDate);
        }
      }).catch(err => {
        console.error('Error creando turnos:', err);
        this.notificationService.error('Error al crear turnos');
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
