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
  @Input() isLoading: boolean = false;
  @Output() cancelarSolicitud = new EventEmitter<DetalleTurno>();

  getEstadoBadgeClass(estado: string): string {
    const clases: Record<string, string> = {
      'disponible': 'pendiente', 'seleccionado': 'confirmada', 'cancelado': 'cancelada'
    };
    return clases[estado] || 'pendiente';
  }

  getEstadoTexto(estado: string): string {
    const textos: Record<string, string> = {
      'disponible': 'Pendiente', 'seleccionado': 'Confirmado', 'cancelado': 'Cancelado'
    };
    return textos[estado] || estado;
  }

  getEstadoMensaje(estado: string): string {
    const mensajes: Record<string, string> = {
      'disponible': '⏳ Esperando confirmación del organizador',
      'seleccionado': '✅ Confirmado por el organizador',
      'cancelado': '❌ Solicitud cancelada'
    };
    return mensajes[estado] || '⏳ Esperando confirmación...';
  }

  getEstadoInfoClass(estado: string): string {
    const clases: Record<string, string> = {
      'disponible': 'info-pendiente',
      'seleccionado': 'info-confirmado',
      'cancelado': 'info-cancelado'
    };
    return clases[estado] || 'info-pendiente';
  }

  puedeCancel(solicitud: DetalleTurno): boolean {
    return solicitud.estado === 'disponible' || solicitud.estado === 'seleccionado';
  }

  onCancelar(solicitud: DetalleTurno): void {
    this.cancelarSolicitud.emit(solicitud);
  }
}
