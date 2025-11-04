import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TurnoEventsService {
  // Evento que se emite cuando se acepta/rechaza una solicitud
  private solicitudActualizadaSource = new Subject<number>(); // Emite el ID del turno
  solicitudActualizada$ = this.solicitudActualizadaSource.asObservable();

  // Notificar que se actualizó una solicitud de un turno
  notificarSolicitudActualizada(turnoId: number) {
    this.solicitudActualizadaSource.next(turnoId);
  }
}
