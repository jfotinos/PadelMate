import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';

// Definir la interfaz de horario
export interface Horario {
  dia: string;
  horaInicio: string;
  horaFin: string;
  duracion: number;
}

// DTO para actualizar horarios
export interface ActualizarHorariosDto {
  horarios: Horario[];
}

@Injectable({
  providedIn: 'root'
})
export class HorarioService {
  static actualizarHorarios(horarios: Horario[]) {
    throw new Error('Method not implemented.');
  }

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }


  actualizarHorarios(dto: ActualizarHorariosDto): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(`${this.apiUrl}/horario-club/update`, dto, { headers, withCredentials: true });
  }
}
