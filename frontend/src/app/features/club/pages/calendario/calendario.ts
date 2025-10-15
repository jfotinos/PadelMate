import { Component, ChangeDetectorRef, ViewChild } from '@angular/core';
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
export class Calendario {
  @ViewChild('calendar') calendar: FullCalendarComponent | undefined;

  // Datos de ejemplo de reservas existentes
  private mockReservations: Reservation[] = [
    { id: 1, courtId: 1, date: '2025-10-15', time: '10:00 - 11:00', title: 'Reservado' },
    { id: 2, courtId: 1, date: '2025-10-15', time: '14:00 - 15:00', title: 'Reservado' },
    { id: 2, courtId: 2, date: '2025-10-15', time: '14:00 - 15:00', title: 'Reservado' },
    { id: 3, courtId: 2, date: '2025-10-20', time: '16:00 - 17:00', title: 'Reservado' },
    { id: 4, courtId: 1, date: '2025-10-22', time: '18:00 - 19:00', title: 'Reservado' },
    { id: 5, courtId: 1, date: '2025-11-12', time: '10:00 - 11:00', title: 'Reservado' },
    { id: 6, courtId: 1, date: '2025-11-22', time: '14:00 - 15:00', title: 'Reservado' },
    { id: 7, courtId: 2, date: '2025-10-25', time: '16:00 - 17:00', title: 'Reservado' },
    { id: 8, courtId: 1, date: '2025-10-29', time: '18:00 - 19:00', title: 'Reservado' },
  ];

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

  constructor(private cdr: ChangeDetectorRef) {
    this.updateReservedSlots();
  }

  private generateTimeSlots(): Slot[] {
    const slots: Slot[] = [];
    for (let hour = 10; hour <= 22; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00 - ${(hour + 1).toString().padStart(2, '0')}:00`;
      slots.push({ time, reserved: false });
    }
    return slots;
  }

  private getReservationsAsEvents(): EventInput[] {
    return this.mockReservations.map(res => {
      const court = this.canchas.find(c => c.id === res.courtId);
      return {
        title: `${court?.name.replace('Cancha', 'Can')} - ${res.time} - ${res.title}`,
        date: res.date,
        backgroundColor: '#ff4444',
        borderColor: '#cc0000',
        extendedProps: {
          time: res.time,
          courtId: res.courtId
        }
      };
    });
  }

  private updateReservedSlots(): void {
    this.canchas.forEach(cancha => {
      cancha.slots.forEach(slot => {
        slot.reserved = false;
        delete slot.eventId;
      });

      this.mockReservations.forEach(res => {
        if (res.courtId === cancha.id) {
          const slot = cancha.slots.find(s => s.time === res.time);
          if (slot) {
            slot.reserved = true;
            slot.eventId = res.id;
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

    const reservationsForDate = this.mockReservations.filter(
      r => r.date === date
    );

    reservationsForDate.forEach(res => {
      const court = this.canchas.find(c => c.id === res.courtId);
      if (court) {
        const slot = court.slots.find(s => s.time === res.time);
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
      // Aquí se integraría con el backend real
      // Por ahora, simulamos la creación de turnos
      this.selectedReservations.forEach(res => {
        const newReservation = {
          id: Math.max(0, ...this.mockReservations.map(r => r.id)) + 1,
          courtId: res.court.id,
          date: res.date,
          time: res.time,
          title: `Reservado (${res.tipo === 'abierto' ? 'Abierto' : 'Cerrado'})`
        };
        this.mockReservations.push(newReservation);
      });
      this.updateReservedSlots();

      alert(`¡Reservas confirmadas exitosamente! Se crearon ${this.selectedReservations.length} turno(s).`);

      this.selectedReservations = [];
      this.cdr.detectChanges();
    } else {
      alert('Por favor, selecciona al menos una fecha, cancha y hora.');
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
