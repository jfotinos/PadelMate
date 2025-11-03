import { Injectable } from '@angular/core';
<<<<<<< HEAD
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';

export interface Cancha {
  id: number;
  nombre: string;
  tipo: string;
}

@Injectable({
  providedIn: 'root'
=======
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';

import { CanchaSimple } from '../shared/models/turno.model'; 


@Injectable({
  providedIn: 'root',
>>>>>>> ef971b313c09015e4024f57807873fc0f4b3c1c3
})
export class CanchaService {
  private apiUrl = environment.apiUrl;

<<<<<<< HEAD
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
}
=======
  constructor(private http: HttpClient) {}

  getCanchasByClub(clubId: number): Observable<CanchaSimple[]> {
    return this.http.get<CanchaSimple[]>(`${this.apiUrl}/cancha/club/${clubId}`, {
      withCredentials: true,
    });
  }
}
>>>>>>> ef971b313c09015e4024f57807873fc0f4b3c1c3
