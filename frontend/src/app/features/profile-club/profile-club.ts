import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Club } from '../../shared/models/club.models';
import { ClubService } from '../../core/services/club.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserCircle, faPencilAlt, faBuilding, faStar } from '@fortawesome/free-solid-svg-icons'; 
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-perfil-club',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule],
  templateUrl: './profile-club.html',
  styleUrl: './profile-club.scss'
})
export class ProfileClubComponent implements OnInit {
  
  public clubData: Club = {
    id: 0,
    nombre: '',
    direccion: '',
    telefono: '',
    precioBase: 0,
    reglasCancelacionAdmision: '',
    correoContacto: '',
  };

  faUserCircle = faUserCircle;
  faPencilAlt = faPencilAlt;
  faBuilding = faBuilding;
  faStar = faStar;

  constructor(private clubService: ClubService, private notif: NotificationService) {}

  ngOnInit(): void {
    this.clubService.getClubPerfil().subscribe({
      next: (data) => {
        this.clubData = data; 
      },
      error: (err) => {
        console.error('Error al cargar el perfil del club:', err);
      }
    });
  }

  onSubmit(): void {
    this.clubService.updateClubProfile(this.clubData).subscribe({
      next: () => {
        this.notif.success('Perfil de club actualizado con éxito.', 'Perfil Club'); 
      },
      error: (err) => {
        console.error('Error al actualizar el perfil del club:', err);
        this.notif.error('Hubo un error al guardar los cambios.', 'Perfil Club'); 
      } // Checkear mensajes de error
    });
  }
}