import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-cancha-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './cancha-card.component.html',
    styleUrls: ['./cancha-card.component.scss']
})
export class CanchaCardComponent {
    // Datos por defecto (hardcodeados)
    @Input() id: number = 1;
    @Input() nombre: string = 'Club Padel Central';
    @Input() direccion: string = 'Calle Principal 123, Buenos Aires';
    @Input() imagen: string = 'https://via.placeholder.com/90x90?text=Cancha';
    @Input() tipo: string = 'Padel';
    @Input() capacidad: number = 4;
    @Input() disponibilidad: string = '08:00 - 22:00';

    @Output() reservar = new EventEmitter<number>(); // Emite el id al hacer click

    // Imagen por defecto si no existe
    get imagenUrl(): string {
        return this.imagen || 'https://via.placeholder.com/90x90?text=Cancha';
    }

    onReservar() {
        this.reservar.emit(this.id);
    }
}
