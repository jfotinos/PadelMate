export type Rol = 'jugador' | 'club' | 'admin';

export class ProfileResponseDto {
    rol: Rol;
    email?: string;

    // Datos jugador
    idJugador?: number;
    nombreJugador?: string;
    categoria?: string | null;
    posicion?: string | null;
    fotoPerfil?: string | null;
    telefonoJugador?: string | null;

    // Datos club
    idClub?: number
    nombreClub?: string;
    direccion?: string | null;
    telefono?: string | null;
    precioHora?: number | null;
    reglasBasicas?: string | null;
}