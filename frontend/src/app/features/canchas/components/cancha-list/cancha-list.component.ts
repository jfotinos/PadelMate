import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CanchaCardComponent } from '../cancha-card/cancha-card.component';
import { Club } from '../services/clubes.service';


@Component({
  selector: 'app-cancha-list',
  standalone: true,
  imports: [CommonModule, CanchaCardComponent],
  templateUrl: './cancha-list.component.html',
  styleUrls: ['./cancha-list.component.scss']
})
export class CanchaListComponent {
  @Input() clubs: Club[] = []; // Recibe un array de clubes

  @Output() reservarCancha = new EventEmitter<number>();

  onReservarCancha(id: number) {
    this.reservarCancha.emit(id); // Emite al componente padre
  }
}
