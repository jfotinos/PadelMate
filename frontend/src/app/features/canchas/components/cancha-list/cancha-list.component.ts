import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CanchaCardComponent } from '../cancha-card/cancha-card.component';
import { CommonModule } from '@angular/common';

export interface Cancha {
  id: number;
  nombre: string;
  direccion: string;
  tipo: string;

  imagen: string;
}

@Component({
  selector: 'app-cancha-list',
  standalone: true,
  imports: [CommonModule, CanchaCardComponent],
  templateUrl: './cancha-list.component.html',
  styleUrls: ['./cancha-list.component.scss']
})
export class CanchaListComponent {
  @Input() canchas: Cancha[] = [];

  @Output() reservarCancha = new EventEmitter<number>();

  onReservarCancha(id: number) {
    this.reservarCancha.emit(id); // Emite al padre
  }
}
