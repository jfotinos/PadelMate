export interface TurnoAbierto {
  id: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  tipo: 'abierto' | 'cerrado';
  slotsTotal: number;
  slotsOcupados: number;
  cancha: {
    id: number;
    nombre: string;
    tipo: string;
  };
  club: {
    id: number;
    nombreClub: string;
    direccion: string;
    imagen?: string;
  };
  owner: {
    id: number;
    nombre: string;
  };
}

export interface DetalleTurno {
  id: number;
  idTurno?: number;
  idJugador: number;
  fechaSolicitud: string;
  estado: 'disponible' | 'seleccionado' | 'cancelado';
  jugador?: {
    id: number;
    nombre: string;
    categoria?: string;
  };
  turno?: Turno;
  turno?: {
    id: number;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    tipo: 'abierto' | 'cerrado';
    slotsTotal: number;
    cancha?: {
      id: number;
      nombre: string;
      tipo?: string;
      club?: {
        id: number;
        nombreClub: string;
        direccion?: string;
        imagen?: string;
      };
    };
  };
}

export interface SolicitudUnirseDto {
  idTurno: number;
  idJugador: number;
}

export interface TurnosAbiertosFiltros {
  fechaDesde?: string;
  fechaHasta?: string;
  ciudad?: string;
  limit?: number;
  offset?: number;
}




export interface ClubSimple {
  id: number;
  nombreClub: string;
  direccion?: string;
  imagen?: string;
}
export interface CanchaSimple {
  id: number;
  nombre: string;
  tipo?: string;
  club?: ClubSimple;
}

export interface Turno {
  id: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  tipo: 'abierto' | 'cerrado';
  slotsTotal?: number;
  slotsOcupados?: number;

  cancha?: CanchaSimple;

  owner?: {
    id: number;
    nombre: string;
  };
}


export interface SolicitudUnirseDto {
  idTurno: number;
  idJugador: number;
}

export interface TurnosAbiertosFiltros {
  fechaDesde?: string;
  fechaHasta?: string;
  ciudad?: string;
  limit?: number;
  offset?: number;
}
