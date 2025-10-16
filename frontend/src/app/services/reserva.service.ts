import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReservaService {
  private apiUrl = 'http://localhost:3000'; // Cambia a environment.apiUrl cuando esté disponible

  constructor(private http: HttpClient) {}

  // Obtener detalle de turno por ID
  getDetalleById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/detalle-turno/${id}`, { withCredentials: true });
  }

  // Obtener solicitudes para un turno
  getDetallesByTurno(idTurno: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/detalle-turno/turno/${idTurno}`, { withCredentials: true });
  }

  // Obtener solicitudes de un jugador
  getDetallesByJugador(idJugador: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/detalle-turno/jugador/${idJugador}`, { withCredentials: true });
  }

  // Solicitar unirse a un turno
  solicitarUnirse(dto: { idTurno: number; idJugador: number }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/api/detalle-turno/solicitar`, dto, { headers, withCredentials: true });
  }

  // Actualizar estado de una solicitud
  actualizarEstado(id: number, dto: { estado: string }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.patch(`${this.apiUrl}/api/detalle-turno/${id}/estado`, dto, { headers, withCredentials: true });
  }

  // Cancelar solicitud
  cancelarSolicitud(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/api/detalle-turno/${id}/cancelar`, {}, { withCredentials: true });
  }
}
