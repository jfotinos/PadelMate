import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// Modelos compartidos para tipado
import { Jugador } from '../../shared/models/jugador.model'; 
import { Club } from '../../shared/models/club.models';


export interface ProfileResponse {
  // Datos comunes
  rol: 'jugador' | 'club' | 'admin';
  email: string;
  
  // Datos del Jugador (opcionales)
  idJugador?: number;
  nombreJugador?: string;
  categoria?: string | null;
  posicion?: string | null;
  fotoPerfil?: string | null;
  puntuacion?: number | null;

  // Datos del Club (opcionales)
  idClub?: number;
  nombreClub?: string;
  direccion?: string | null;
  telefono?: string | null;
  reglasBasicas?: string | null;
  precioBase?: number | null;
  correoContacto?: string | null;
  reglasCancelacionAdmision?: string | null;
}

export type UpdateProfileData = Partial<ProfileResponse>;


@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private apiUrl = 'http://localhost:3000'
  

  constructor(private http: HttpClient) { }


  getMyProfile(): Observable<ProfileResponse> {
    return this.http.get<ProfileResponse>(`${this.apiUrl}/profile/me`, { withCredentials: true });
  }

  updateMyProfile(profileData: UpdateProfileData): Observable<ProfileResponse> {
    return this.http.patch<ProfileResponse>(`${this.apiUrl}/profile/me`, profileData, { withCredentials: true });
  }
}
