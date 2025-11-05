import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Club } from '../services/clubes.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-cancha-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cancha-card.component.html',
    styleUrls: ['./cancha-card.component.scss']
})
export class CanchaCardComponent {
    @Input() club!: Club; // Recibe todo el club
    // @Output() reservar = new EventEmitter<number>();

    constructor(
        private router: Router
    ) { }

    get imagenUrl(): string {
        return this.club?.imagen || 'https://nftcalendar.io/storage/uploads/2022/02/21/image-not-found_0221202211372462137974b6c1a.png';
    }

    onReservar(): void {
        this.router.navigate(['/canchas/reserva', this.club.id]); // pasa el ID como parámetro
    }
}
