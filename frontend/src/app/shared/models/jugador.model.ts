export interface Jugador {
  id: number;
  nombreCompleto: string;
  mail: string;
  telefono: string;
  puntuacion: number;
  posicionPreferida: string;
  image: string;
}

export interface JugadorMe {
  id: number;
  nombre: string;
  email: string;
  avatarUrl?: string;
}

export interface ProximaReserva {
  club: string;
  cancha: string;
  fecha: string;
  hora: string;
}

export interface TurnoAbiertoItem {
  id: number;
  club: string;
  nivel?: string;
  hora: string;
}

export interface StatsJugador {
  jugados: number;
  ganados: number;
  perdidos: number;
  racha: ('G' | 'P')[];
  winrate: number;
}
