import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DetalleTurno } from '../../../../../shared/models/turno.model';
import { TurnoConDetalleDTO } from '../../../../../services/turno.service';
export interface TurnoView extends TurnoConDetalleDTO {
  isExpanded?: boolean;
}

@Component({
  selector: 'app-tabla-turnos',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './tabla-turnos.html',
  styleUrls: ['./tabla-turnos.scss'],
})
export class TablaTurnosComponent {
  @Input() turnos: TurnoView[] = [];

  @Output() onToggleDetalle = new EventEmitter<TurnoView>();
  @Output() onCancelarTurno = new EventEmitter<number>();

  constructor() { }

  handleToggle(turno: TurnoView): void {
    this.onToggleDetalle.emit(turno);
  }

  handleCancelar(event: MouseEvent, turnoId: number): void {
    event.stopPropagation();
    this.onCancelarTurno.emit(turnoId);
  }
}
