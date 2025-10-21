// src/app/services/club.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

@Injectable({
    providedIn: 'root'
})
export class ClubService {

    private apiUrl = '/api/club'; // Usa proxy

    constructor(private http: HttpClient) { }

    getClubs(): Observable<Club[]> {
        console.log('ClubService: fetching clubs...');
        return this.http.get<Club[]>(this.apiUrl);
    }
}
