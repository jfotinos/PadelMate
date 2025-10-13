import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ciudad {
    idCiudad: number;
    nombre: string;
    provincia: string;
    activo: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class CiudadService {
    private apiUrl = 'http://localhost:3000/api/ciudad';

    constructor(private http: HttpClient) { }

    getCiudades(): Observable<Ciudad[]> {
        console.log('CiudadService: fetching ciudades...');
        return this.http.get<Ciudad[]>(this.apiUrl);
    }
}
