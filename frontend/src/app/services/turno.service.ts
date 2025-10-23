import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';

@Injectable({
  providedIn: 'root'
})
export class TurnoService {
  private apiUrl = environment.apiUrl; // Usa proxy para redirigir a localhost:3000

  constructor(private http: HttpClient) {}

  // Obtener turnos por cancha y fecha
  getTurnosByCanchaYFecha(idCancha: number, fecha: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/turnos?cancha=${idCancha}&fecha=${fecha}`, { withCredentials: true });
  }

  // Crear un nuevo turno
  createTurno(dto: { idCancha: number; fecha: string; horaInicio: string; horaFin: string; tipo?: string; slotsTotal?: number }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/turnos/create`, dto, { headers, withCredentials: true });
  }

  // Obtener todos los turnos
  getAllTurnos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/turnos/all`, { withCredentials: true });
  }

  // Obtener turnos por tipo
  getTurnosByTipo(tipo: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/turnos/tipo/${tipo}`, { withCredentials: true });
  }

  // Eliminar un turno
  deleteTurno(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/turnos/${id}`, { withCredentials: true });
  }
}
