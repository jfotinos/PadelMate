import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';
import { CanchaSimple } from '../shared/models/turno.model';

export interface Cancha {
  id: number;
  nombre: string;
  tipo: string;
}

@Injectable({
  providedIn: 'root'
})
export class CanchaService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  getCanchas(): Observable<Cancha[]> {
    return this.http.get<Cancha[]>(`${this.apiUrl}/cancha/user`, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true
    });
  }

  createCancha(data: { nombre: string; tipo: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/cancha/create`, data, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true
    });
  }

  deleteCancha(id_cancha: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/cancha/delete/${id_cancha}`, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      withCredentials: true
    });
  }


  getCanchasByClub(clubId: number): Observable<CanchaSimple[]> {
    return this.http.get<CanchaSimple[]>(`${this.apiUrl}/cancha/club/${clubId}`, {
      withCredentials: true,
    });
  }
}
