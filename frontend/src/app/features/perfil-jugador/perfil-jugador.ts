import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Jugador } from '../../shared/models/jugador.model';
import { JugadorService } from '../../core/services/jugador.service';
import { CalificacionEstrellas  } from '../calificacion-estrellas/calificacion-estrellas';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserCircle, faPencilAlt, faBuilding, faStar } from '@fortawesome/free-solid-svg-icons'; 

@Component({
  selector: 'app-perfil-jugador',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule, CalificacionEstrellas],
  templateUrl: './perfil-jugador.html',
  styleUrl: './perfil-jugador.scss'
})
export class PerfilJugadorComponent implements OnInit {
   
   public jugadorPerfil: Jugador = {
    id: 0,
    nombreCompleto: '',
    mail: '',
    telefono: '',
    puntuacion: 0, 
    posicionPreferida: 'Drive', 
    image: ''
  };

  faUserCircle = faUserCircle;
  faPencilAlt = faPencilAlt;
  faBuilding = faBuilding;
  faStar = faStar;

  posiciones: string[] = ['Drive', 'Revés', 'Ambos']; 
  maxPuntuacion: number = 5; 

  constructor(private jugadorService: JugadorService) {}

  ngOnInit(): void {
    this.jugadorService.getPerfilJugador().subscribe({
      next: (data) => {
        this.jugadorPerfil = data;
      },
      error: (err) => {
        console.error('Error al cargar el perfil del jugador:', err);
      }
    });
  }

  onPuntuacionChange(puntuacion: number): void {
    this.jugadorPerfil.puntuacion = puntuacion;
  }

  onSubmit(): void {
    this.jugadorService.updatePlayerProfile(this.jugadorPerfil).subscribe({
      next: () => {
        alert('Perfil de jugador actualizado con éxito.');
      },
      error: (err) => {
        console.error('Error al actualizar el perfil del jugador:', err);
        alert('Hubo un error al guardar los cambios.');
      }
    });
  }
}