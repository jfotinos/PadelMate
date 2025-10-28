import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Turno } from '../../../../shared/models/turno.model';

@Component({
  selector: 'app-lista-reservas-propias',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './lista-reservas-propias.html',
  styleUrls: ['./lista-reservas-propias.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaReservasPropiasComponent {
  @Input() reservasFuturas: Turno[] = [];
  @Input() reservasPasadas: Turno[] = [];
  @Input() isLoading: boolean = false;

  @Output() cancelarReserva = new EventEmitter<Turno>();

  onCancelar(reserva: Turno): void {
    this.cancelarReserva.emit(reserva);
  }
}
