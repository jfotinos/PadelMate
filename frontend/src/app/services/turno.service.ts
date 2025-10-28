import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';
import { Turno } from '../shared/models/turno.model';

@Injectable({
  providedIn: 'root'
})
export class TurnoService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // Obtener turnos por cancha y fecha
  getTurnosByCanchaYFecha(idCancha: number, fecha: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/turnos?cancha=${idCancha}&fecha=${fecha}`, { withCredentials: true });
  }

  // // Crear un nuevo turno
  // createTurno(dto: { idCancha: number; fecha: string; horaInicio: string; horaFin: string; tipo?: string; slotsTotal?: number }): Observable<any> {
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  //   return this.http.post(`${this.apiUrl}/turnos/create`, dto, { headers, withCredentials: true });
  // }

  async createTurno(): Promise<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'User-Agent': 'insomnia/11.0.2',
    });

    const body = {
      turnos: [
        {
          idCancha: 1,
          fecha: '2025-01-01',
          horaInicio: '10:00:00',
          horaFin: '11:00:00',
          tipo: 'abierto',
          slotsTotal: 4,
        },
        {
          idCancha: 2,
          fecha: '2025-01-02',
          horaInicio: '11:00:00',
          horaFin: '12:00:00',
          tipo: 'abierto',
          slotsTotal: 4,
        },
        {
          idCancha: 3,
          fecha: '2025-01-03',
          horaInicio: '13:00:00',
          horaFin: '14:00:00',
          tipo: 'abierto',
          slotsTotal: 4,
        },
      ],
    };


    return await firstValueFrom(
      this.http.post(`${this.apiUrl}/turnos/create`, body, {
        headers,
        withCredentials: true,
      })
    );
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

  getMisTurnosPropios(): Observable<Turno[]> {
    const url = `${this.apiUrl}/profile/me/turnos-propios`;
    return this.http.get<Turno[]>(url, { withCredentials: true });
  }

  deleteTurnoPrueba(id: number): Observable<void> {
    const url = `${this.apiUrl}/turno/${id}`;
    return this.http.delete<void>(url, { withCredentials: true });
  }
}
