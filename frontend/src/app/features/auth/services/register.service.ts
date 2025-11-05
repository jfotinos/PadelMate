import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../enviroments/enviroments';

export interface RegisterRequest {
  nombre: string;
  email: string;
  password: string;
  rol: 'jugador' | 'club';
}

export interface RegisterResponse {
  message: string;
  user: {
    id?: number;
    nombre: string;
    email: string;
    rol: 'jugador' | 'club';
  };
  token?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<RegisterResponse> {
    console.log('RegisterService → Enviando datos de registro:', data);
    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/user/register`,
      data,
      { withCredentials: true }
    );
  }
}
