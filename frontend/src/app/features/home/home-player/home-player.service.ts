import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of, forkJoin } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { JugadorMe, ProximaReserva, TurnoAbiertoItem, StatsJugador } from "../../../shared/models/jugador.model";
import { environment } from '../../../../../enviroments/enviroments';

const API_BASE = environment.apiUrl;

@Injectable({
  providedIn: 'root'
})
export class HomePlayerService {
    private http = inject(HttpClient);

    me(): Observable<JugadorMe> {
      return this.http.get<any>(`${API_BASE}/player/usuario`).pipe(
        map(jugador => ({
          id: jugador.id,
          nombre: jugador.nombre,
          email: jugador.usuario?.email || '',
          avatarUrl: jugador.fotoPerfil || undefined
        })),
        catchError(() => of({
          id: 0,
          nombre: 'Invitado',
          email: '',
          avatarUrl: ''
        }))
      );
    }

    proximaReserva(): Observable<ProximaReserva | null> {
      return this.http.get<ProximaReserva | null>(`${API_BASE}/reservas/proxima-reserva`).pipe(
        catchError(() => of(null))
      );
    }

    turnosAbiertos(limit = 3): Observable<TurnoAbiertoItem[]> {
      // Nota: Este método debería usar TurnoAbiertoService directamente, 
      // pero por ahora retornamos array vacío ya que se carga en loadTurnosAbiertos()
      return of([]);
    }

    stats(): Observable<StatsJugador> {
      return this.http.get<StatsJugador>(`${API_BASE}/stats/me`).pipe(
        catchError(() => of({
          jugados: 75,
          ganados: 51,
          perdidos: 24,
          racha: ['G', 'G', 'G', 'P', 'G', 'G', 'G', 'G', 'P', 'G'] as ("G" | "P")[],
          winrate: 68
        }))
      );
    }

    all() {
      return forkJoin({
        me: this.me(),
        proximaReserva: this.proximaReserva(),
        turnosAbiertos: this.turnosAbiertos(),
        stats: this.stats()
      });
    }
}