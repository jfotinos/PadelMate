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
    return Math.max(0, this.turno.slotsTotal - this.turno.slotsOcupados);
  }

  get porcentajeOcupacion(): number {
    const total = Math.max(1, this.turno.slotsTotal);
    return Math.round((this.turno.slotsOcupados / total) * 100);
  }

  get slotsOcupadosDisplay(): number {
    return this.turno.slotsOcupados;
  }

  get slotsTotalDisplay(): number {
    return this.turno.slotsTotal;
  }

  get fechaFormateada(): string {
    const fecha = new Date(this.turno.fecha + 'T00:00:00');
    const dia = fecha.getDate().toString().padStart(2, '0');
    const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
    const anio = fecha.getFullYear();
    return `${dia}/${mes}/${anio}`;
  }

  get horaFormateada(): string {
    return `${this.turno.horaInicio.substring(0, 5)} - ${this.turno.horaFin.substring(0, 5)}`;
  }

  onUnirse(): void {
    this.unirse.emit(this.turno.id);
  }
}
