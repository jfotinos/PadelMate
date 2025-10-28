import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DetalleTurno } from '../../../../shared/models/turno.model';

@Component({
  selector: 'app-lista-solicitudes',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './lista-solicitudes.html',
  styleUrls: ['./lista-solicitudes.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListaSolicitudesComponent {
  @Input() solicitudesPendientes: DetalleTurno[] = [];
  @Input() solicitudesConfirmadas: DetalleTurno[] = [];
  @Input() solicitudesHistorial: DetalleTurno[] = [];
  @Input() isLoading: boolean = false;

  @Output() cancelarSolicitud = new EventEmitter<DetalleTurno>();

  getEstadoBadgeClass(estado: string): string {
    const clases: Record<string, string> = {
      'disponible': 'pendiente',
      'seleccionado': 'confirmada',
      'cancelado': 'cancelada'
    };
    return clases[estado] || 'pendiente';
  }

  getEstadoTexto(estado: string): string {
    const textos: Record<string, string> = {
      'disponible': 'Pendiente',
      'seleccionado': 'Confirmado',
      'cancelado': 'Cancelado'
    };
    return textos[estado] || estado;
  }

  puedeCancel(solicitud: DetalleTurno): boolean {
    // Solo se puede cancelar las que están pendientes ('disponible')
    return solicitud.estado === 'disponible';
  }

  // --- Método para emitir el evento ---
  onCancelar(solicitud: DetalleTurno): void {
    this.cancelarSolicitud.emit(solicitud);
  }
}
