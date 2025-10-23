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

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  register(data: RegisterRequest): Observable<any> {
    console.log('RegisterService: Sending registration data', data);
    return this.http.post(`${this.apiUrl}/user/register`, data);
  }
}
