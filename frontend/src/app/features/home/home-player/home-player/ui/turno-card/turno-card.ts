import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TurnoAbierto } from '../../../../../../shared/models/turno.model';

@Component({
  selector: 'app-turno-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './turno-card.html',
  styleUrls: ['./turno-card.scss']
})
export class TurnoCardComponent {
  @Input() turno!: TurnoAbierto;
  @Input() compact: boolean = false; 
  @Output() unirse = new EventEmitter<number>();

  get slotsDisponibles(): number {
    const slotsReales = this.turno.slotsTotal - 1;
    const ocupados = Math.max(0, this.turno.slotsOcupados - 1);
    return Math.max(0, slotsReales - ocupados);
  }

  get porcentajeOcupacion(): number {
    const slotsReales = Math.max(1, this.turno.slotsTotal - 1);
    const ocupados = Math.max(0, this.turno.slotsOcupados - 1);
    return Math.round((ocupados / slotsReales) * 100);
  }

  get slotsOcupadosDisplay(): number {
    return Math.max(0, this.turno.slotsOcupados - 1);
  }

  get slotsTotalDisplay(): number {
    return Math.max(1, this.turno.slotsTotal - 1);
  }

  get fechaFormateada(): string {
    const fecha = new Date(this.turno.fecha + 'T00:00:00');
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    const diff = fecha.getTime() - hoy.getTime();
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (dias === 0) return 'Hoy';
    if (dias === 1) return 'Mañana';
    if (dias < 7) return `${dias} días`;

    const opciones: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' };
    return fecha.toLocaleDateString('es-AR', opciones);
  }

  get horaFormateada(): string {
    return `${this.turno.horaInicio.substring(0, 5)} - ${this.turno.horaFin.substring(0, 5)}`;
  }

  onUnirse(): void {
    this.unirse.emit(this.turno.id);
  }
}
