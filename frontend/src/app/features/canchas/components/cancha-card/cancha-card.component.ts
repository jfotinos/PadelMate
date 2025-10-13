import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Club } from '../services/clubes.service';

@Component({
    selector: 'app-cancha-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cancha-card.component.html',
    styleUrls: ['./cancha-card.component.scss']
})
export class CanchaCardComponent {
    @Input() club!: Club; // Recibe todo el club
    @Output() reservar = new EventEmitter<number>();

    get imagenUrl(): string {
        return this.club?.imagen || 'https://via.placeholder.com/90x90?text=Cancha';
    }

    onReservar() {
        this.reservar.emit(this.club.id);
    }
}
