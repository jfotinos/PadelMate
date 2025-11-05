import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jugador } from '../../shared/models/jugador.model';
import { environment } from '../../../../enviroments/enviroments';

@Injectable({
    providedIn: 'root'
})

export class JugadorService {
    private apiUrl = `${environment.apiUrl}/jugador`;

    constructor(private http: HttpClient) { }

    getPerfilJugador(): Observable<Jugador> {
        return this.http.get<Jugador>(this.apiUrl);
    }
    updatePlayerProfile(profile: Jugador): Observable<any> {
        return this.http.put(this.apiUrl, profile);
    }
}