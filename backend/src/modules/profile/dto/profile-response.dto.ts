export type Rol = 'jugador' | 'club' | 'admin';

export class ProfileResponseDto {
    rol: Rol;
    email?: string;
    idUsuario?: number;

    // Datos jugador
    idJugador?: number;
    nombreJugador?: string;
    categoria?: string | null;
    posicion?: string | null;
    fotoPerfil?: string | null;
    telefonoJugador?: string | null;
    puntuacion?: number | null;

    // Datos club
    idClub?: number
    nombreClub?: string;
    direccion?: string | null;
    telefono?: string | null;
    imagenClub?: string | null;
    precioBase?: number | null;
    reglasBasicas?: string | null;
}