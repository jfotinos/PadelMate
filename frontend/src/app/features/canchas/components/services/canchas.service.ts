import { Injectable } from '@angular/core';
import { Cancha } from '../../models/cancha.model';

@Injectable({
    providedIn: 'root',
})
export class CanchasService {
    // Canchas hardcodeadas por club
    private canchasPorClub: Record<number, Cancha[]> = {
        1: [
            {
                id: 101,
                nombre: 'Cancha 1 - Césped Sintético',
                tipo: 'Exterior',
                disponible: true,
                imagen: 'https://images.unsplash.com/photo-1601224745489-882e56a77d8e?w=800',
            },
            {
                id: 102,
                nombre: 'Cancha 2 - Césped Sintético',
                tipo: 'Interior',
                disponible: false,
                imagen: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800',
            },
        ],
        2: [
            {
                id: 201,
                nombre: 'Cancha Norte 1',
                tipo: 'Exterior',
                disponible: true,
                imagen: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=800',
            },
            {
                id: 202,
                nombre: 'Cancha Norte 2',
                tipo: 'Exterior',
                disponible: true,
                imagen: 'https://images.unsplash.com/photo-1610970878459-a0e464d7592e?w=800',
            },
        ],
        3: [
            {
                id: 301,
                nombre: 'Cancha Sur - Techada',
                tipo: 'Interior',
                disponible: true,
                imagen: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800',
            },
        ],
    };

    constructor() { }

    /**
     * Retorna las canchas disponibles para un club dado.
     * Si el club no tiene canchas, retorna un array vacío.
     */
    async getCanchasDisponibles(clubId: number): Promise<Cancha[]> {
        // simulamos una demora para parecer una llamada a la API
        await this.delay(500);

        return this.canchasPorClub[clubId] || [];
    }

    private delay(ms: number) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
