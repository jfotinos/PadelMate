import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from '../../../enviroments/enviroments';
import { DetalleTurno } from '../shared/models/turno.model';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Obtener detalle de turno por ID
  getDetalleById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/detalle-turno/${id}`, { withCredentials: true });
  }

  // Obtener solicitudes para un turno
  getDetallesByTurno(idTurno: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/detalle-turno/turno/${idTurno}`, { withCredentials: true });
  }

  // Obtener solicitudes de un jugador
  getDetallesByJugador(idJugador: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/detalle-turno/jugador/${idJugador}`, { withCredentials: true });
  }

  // Solicitar unirse a un turno
  solicitarUnirse(dto: { idTurno: number; idJugador: number }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/detalle-turno/solicitar`, dto, { headers, withCredentials: true });
  }

  // Actualizar estado de una solicitud
  actualizarEstado(id: number, dto: { estado: string }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.patch(`${this.apiUrl}/detalle-turno/${id}/estado`, dto, { headers, withCredentials: true });
  }

  // Aceptar solicitud (owner)
  aceptarSolicitud(id: number): Observable<any> {
    return this.actualizarEstado(id, { estado: 'seleccionado' });
  }

  // Rechazar solicitud (owner)
  rechazarSolicitud(id: number): Observable<any> {
    return this.actualizarEstado(id, { estado: 'cancelado' });
  }

  // Cancelar solicitud
  cancelarSolicitud(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/detalle-turno/${id}/cancelar`, {}, { withCredentials: true });
  }

  getMisReservas(): Observable<DetalleTurno[]> {
    const url = `${this.apiUrl}/profile/me/reservas`;
    return this.http.get<DetalleTurno[]>(url, { withCredentials: true });
  }

  cancelarSolicitudJug(idDetalleTurno: number): Observable<void> {
    const url = `${this.apiUrl}/detalle-turno/${idDetalleTurno}`;
    return this.http.delete<void>(url, { withCredentials: true });
  }
}
