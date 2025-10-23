import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { TurnoAbierto, DetalleTurno, SolicitudUnirseDto, TurnosAbiertosFiltros } from '../../../../shared/models/turno.model';
import { environment } from '../../../../../../enviroments/enviroments';

const API_BASE = environment.apiUrl;

@Injectable({
  providedIn: 'root'
})
export class TurnoAbiertoService {
  private http = inject(HttpClient);

  getTurnosAbiertos(filtros?: TurnosAbiertosFiltros): Observable<TurnoAbierto[]> {
    const hoy = new Date();
    const enUnaSemana = new Date();
    enUnaSemana.setDate(hoy.getDate() + 10);

    const params: any = {
      fechaDesde: filtros?.fechaDesde || this.formatDate(hoy),
      fechaHasta: filtros?.fechaHasta || this.formatDate(enUnaSemana),
    };

    if (filtros?.limit) params.limit = filtros.limit;
    if (filtros?.offset) params.offset = filtros.offset;
    if (filtros?.ciudad) params.ciudad = filtros.ciudad;

    return this.http.get<any[]>(`${API_BASE}/turnos/tipo/abierto`).pipe(
      map(turnos => this.mapTurnosToTurnosAbiertos(turnos)),
      catchError(err => {
        console.error('Error al obtener turnos abiertos:', err);
        return of([]);
      })
    );
  }

  solicitarUnirse(dto: SolicitudUnirseDto): Observable<DetalleTurno> {
    return this.http.post<DetalleTurno>(`${API_BASE}/detalle-turno/solicitar`, dto, {
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(
      catchError(err => {
        console.error('Error en solicitarUnirse:', err);
        return throwError(() => err);
      })
    );
  }

  getMisSolicitudes(idJugador: number): Observable<DetalleTurno[]> {
    return this.http.get<DetalleTurno[]>(`${API_BASE}/detalle-turno/jugador/${idJugador}`, {
      withCredentials: true
    });
  }

  cancelarSolicitud(idDetalle: number): Observable<DetalleTurno> {
    return this.http.patch<DetalleTurno>(`${API_BASE}/detalle-turno/${idDetalle}/cancelar`, {}, {
      withCredentials: true
    });
  }

  getDetalleTurno(idDetalle: number): Observable<DetalleTurno> {
    return this.http.get<DetalleTurno>(`${API_BASE}/detalle-turno/${idDetalle}`, {
      withCredentials: true
    });
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private mapTurnosToTurnosAbiertos(turnos: any[]): TurnoAbierto[] {
    return turnos
      .filter(t => { // Filtramos por los próximos 10 días
        const fechaTurno = new Date(t.fecha);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const limite = new Date();
        limite.setDate(hoy.getDate() + 10);
        return fechaTurno >= hoy && fechaTurno <= limite;
      })
      .map(t => ({
        id: t.id,
        fecha: t.fecha,
        horaInicio: t.horaInicio,
        horaFin: t.horaFin,
        tipo: t.tipo,
        slotsTotal: t.slotsTotal || 4,
        slotsOcupados: t.detalles?.filter((d: any) => d.estado === 'seleccionado').length || 0,
        cancha: {
          id: t.cancha?.id || t.idCancha,
          nombre: t.cancha?.nombre || `Cancha ${t.idCancha}`,
          tipo: t.cancha?.tipo || 'Profesional'
        },
        club: {
          id: t.cancha?.club?.id || 0,
          nombreClub: t.cancha?.club?.nombreClub || 'Club sin nombre',
          direccion: t.cancha?.club?.direccion || '',
          imagen: t.cancha?.club?.imagen
        },
        owner: {
          id: t.idUsuario,
          nombre: t.usuario?.nombre || 'Usuario'
        }
      }))
      .sort((a, b) => {
        const fechaA = new Date(`${a.fecha} ${a.horaInicio}`);
        const fechaB = new Date(`${b.fecha} ${b.horaInicio}`);
        return fechaA.getTime() - fechaB.getTime();
      });
  }
}
