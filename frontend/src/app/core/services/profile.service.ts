import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../enviroments/enviroments';

export interface ProfileResponse {
  rol: 'jugador' | 'club' | 'admin';
  email: string;

  // Datos del Jugador
  idJugador?: number;
  nombreJugador?: string;
  categoria?: string | null;
  posicion?: string | null;
  fotoPerfil?: string | null;
  puntuacion?: number | null;
  telefonoJugador?: string | null;

  // Datos del Club
  idClub?: number;
  nombreClub?: string;
  direccion?: string | null;
  telefono?: string | null;
  reglasBasicas?: string | null;
  precioBase?: number | null;
  correoContacto?: string | null;
  reglasCancelacionAdmision?: string | null;
}

// Tipo para la actualización
export type UpdateProfileData = Partial<ProfileResponse>;

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private http = inject(HttpClient);
  private apiBaseUrl = environment.apiUrl;
  getMyProfile(): Observable<ProfileResponse> {
    const url = `${this.apiBaseUrl}/profile/me`;
    return this.http.get<ProfileResponse>(url, { withCredentials: true });
  }

  updateMyProfile(profileData: UpdateProfileData): Observable<ProfileResponse> {
    const url = `${this.apiBaseUrl}/profile/me`;
    return this.http.patch<ProfileResponse>(url, profileData, { withCredentials: true });
  }
}