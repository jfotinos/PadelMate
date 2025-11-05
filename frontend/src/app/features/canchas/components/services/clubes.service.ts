// src/app/services/club.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { environment } from '../../../../../../enviroments/enviroments';

export interface Ciudad {
    idCiudad: number;
    nombre: string;
    provincia: string;
    activo: boolean;
}

export interface Club {
    id: number;
    nombreClub: string;
    direccion?: string;
    telefonoContacto?: string;
    reglasBasicas?: string;
    imagen?: string;
    ciudad?: Ciudad;
}

export interface ClubRequest {
    nombreClub: string;
    direccion?: string;
    telefonoContacto?: string;
    reglasBasicas?: string;
    imagen?: string;
    ciudadId?: number;
}

export interface ClubResponse {
    id: number;
    nombreClub: string;
    direccion?: string;
    telefonoContacto?: string;
    reglasBasicas?: string;
    imagen?: string;
    ciudad?: Ciudad;
}

@Injectable({
    providedIn: 'root',
})
export class ClubService {


    private apiUrl = `${environment.apiUrl}/club`;

    constructor(private http: HttpClient) { }

    // Obtener un club por ID
    getClub(id: number): Promise<Club> {
        return firstValueFrom(
            this.http.get<Club>(`${this.apiUrl}/${id}`, { withCredentials: true })
        );
    }

    // Obtener todos los clubes
    getClubs(): Observable<Club[]> {
        return this.http.get<Club[]>(this.apiUrl, {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // Crear un nuevo club
    createClub(club: ClubRequest): Observable<ClubResponse> {
        return this.http.post<ClubResponse>(this.apiUrl, club, {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // Actualizar un club
    updateClub(id: number, clubData: Partial<ClubRequest>): Observable<ClubResponse> {
        return this.http.patch<ClubResponse>(`${this.apiUrl}/${id}`, clubData, {
            withCredentials: true,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
