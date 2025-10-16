import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TurnoService {
  private apiUrl = 'http://localhost:3000'; // Cambia a environment.apiUrl cuando esté disponible

  constructor(private http: HttpClient) {}

  // Obtener turnos por cancha y fecha
  getTurnosByCanchaYFecha(idCancha: number, fecha: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/turnos?cancha=${idCancha}&fecha=${fecha}`, { withCredentials: true });
  }

  // Crear un nuevo turno
  createTurno(dto: { idCancha: number; fecha: string; horaInicio: string; horaFin: string; tipo?: string; slotsTotal?: number }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/api/turnos/create`, dto, { headers, withCredentials: true });
  }

  // Obtener todos los turnos
  getAllTurnos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/turnos/all`, { withCredentials: true });
  }

  // Obtener turnos por tipo
  getTurnosByTipo(tipo: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/turnos/tipo/${tipo}`, { withCredentials: true });
  }

  // Eliminar un turno
  deleteTurno(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/api/turnos/${id}`, { withCredentials: true });
  }
}
