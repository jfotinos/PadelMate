import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { firstValueFrom, Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';
export interface TurnoDto {
  idCancha: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  tipo: string;
  slotsTotal: number;
}

export interface CreateTurnosDTO {
  turnos: TurnoDto[];
}

export interface TurnoResponseDTO {
  id: number; //lo agregue por la tabla de turnos del club
  id_club: number;
  id_cancha: number;
  fecha: string;       // formato 'YYYY-MM-DD'
  hora_inicio: string; // formato 'HH:mm:ss'
  hora_fin: string;    // formato 'HH:mm:ss'
  estado: string;      // ejemplo: 'Disponible', 'Reservado', etc.
}
//dto para filtrar turnos
export interface QueryTurnoDto {
  idClub: number;
  fecha?: string;
  idCancha?: number;
  page?: number;
  limit?: number;
}

export interface PaginatedTurnoResponse {
  turnos: TurnoConDetalleDTO[];
  total: number;
}
export interface TurnoConDetalleDTO {
  id: number;
  idCancha: number;         
  cancha: CanchaSimple; 
  fecha: string;
  horaInicio: string;
  horaFin: string;
  tipo: 'abierto' | 'cerrado';
  slotsTotal: number;
  idUsuario: number;
  detalles: DetalleTurno[];
}

// DTO para la lista de turnos
export type GetAllTurnosDTO = TurnoResponseDTO[];
import { CanchaSimple, DetalleTurno, Turno } from '../shared/models/turno.model';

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

  async createTurno(dto: CreateTurnosDTO): Promise<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'User-Agent': 'insomnia/11.0.2',
    });

    return await firstValueFrom(
      this.http.post(`${this.apiUrl}/turnos/create`, dto, {
        headers,
        withCredentials: true,
      })
    );
  }

  // Obtener todos los turnos filtrados por club y fecha
  getAllTurnos(idClub: number, fecha: string): Observable<GetAllTurnosDTO> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body = { idClub, fecha };
    return this.http.post<GetAllTurnosDTO>(`${this.apiUrl}/turnos/getTurnos`, body, { headers, withCredentials: true });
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

  searchTurnos(dto: QueryTurnoDto): Observable<PaginatedTurnoResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<PaginatedTurnoResponse>(
      `${this.apiUrl}/turnos/getTurnosFiltrados`, 
      dto, 
      { headers, withCredentials: true }
    );
  }
}
