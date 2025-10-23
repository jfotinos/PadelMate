import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar as fasStar } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-calificacion-estrellas',
  standalone: true, 
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './calificacion-estrellas.html',
  styleUrl: './calificacion-estrellas.scss'
})
export class CalificacionEstrellas {
  @Input() puntuacion: number = 0;
  @Input() maxPuntuacion: number = 5;
  @Input() editable: boolean = false;
  @Output() puntuacionChange = new EventEmitter<number>();

  public faStar = fasStar;

  get starsArray(): number[] {
    return Array(this.maxPuntuacion).fill(0).map((x, i) => i + 1);
  }
  isStarFilled(starIndex: number): boolean {
    return starIndex <= this.puntuacion;
  }

  constructor() { }

  rate(puntuacion: number): void {
    if (this.editable) {
      this.puntuacion = puntuacion;
      this.puntuacionChange.emit(this.puntuacion);
    }
  }
}
