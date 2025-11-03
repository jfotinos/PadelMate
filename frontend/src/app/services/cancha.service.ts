import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../enviroments/enviroments';

import { CanchaSimple } from '../shared/models/turno.model'; 


@Injectable({
  providedIn: 'root',
})
export class CanchaService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCanchasByClub(clubId: number): Observable<CanchaSimple[]> {
    return this.http.get<CanchaSimple[]>(`${this.apiUrl}/cancha/club/${clubId}`, {
      withCredentials: true,
    });
  }
}