import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUserCircle, faPencilAlt, faSave, faTimes, faSpinner, faStar } from '@fortawesome/free-solid-svg-icons';
import { HttpErrorResponse } from '@angular/common/http';

import { CalificacionEstrellas } from '../../components/calificacion-estrellas/calificacion-estrellas';
import { NotificationService } from '../../../../core/services/notification.service';
import { ProfileService, ProfileResponse } from '../../../../core/services/profile.service';

@Component({
  selector: 'app-perfil-jugador',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    CalificacionEstrellas
  ],
  templateUrl: './profile-player.html',
  styleUrls: ['./profile-player.scss']
})
export class PlayerProfileComponent implements OnInit {

  playerForm!: FormGroup;
  isLoading = false;
  isEditMode = false;
  profileData: ProfileResponse | null = null;
  puntuacion = 0;

  faUserCircle = faUserCircle;
  faPencilAlt = faPencilAlt;
  faSave = faSave;
  faTimes = faTimes;
  faSpinner = faSpinner;
  faStar = faStar;

  posiciones: string[] = ['Drive', 'Revés', 'Indistinto'];
  categorias: string[] = ['1ra', '2da', '3ra', '4ta', '5ta', '6ta', 'Principiante'];

  constructor(
    private profileService: ProfileService,
    private fb: FormBuilder,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadProfile();
  }

  initializeForm(): void {
    this.playerForm = this.fb.group({
      nombreJugador: ['', [Validators.required, Validators.minLength(3)]],
      email: [{ value: '', disabled: true }],
      telefonoJugador: ['', [Validators.pattern('^[0-9+\\-()\\s]+$')]],
      fotoPerfil: [''],
      categoria: [''],
      posicion: ['']
    });
    this.playerForm.disable();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.profileService.getMyProfile().subscribe({
      next: (data) => {
        if (data.rol === 'jugador') {
          this.profileData = data;
          this.puntuacion = (data as any).puntuacion || 0;

          this.playerForm.patchValue({
            nombreJugador: data.nombreJugador,
            email: data.email,
            telefonoJugador: (data as any).telefono,
            fotoPerfil: data.fotoPerfil,
            categoria: data.categoria,
            posicion: data.posicion
          });
        } else {
          this.notificationService.error('El perfil actual no corresponde a un jugador.', 'Error de Rol');
        }
        this.isLoading = false;
        this.playerForm.disable();
      },
      error: (err) => {
        console.error('Error al cargar el perfil del jugador:', err);
        this.notificationService.error('No se pudo cargar tu perfil.', 'Error de Carga');
        this.isLoading = false;
      }
    });
  }

  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.playerForm.enable();
      this.playerForm.get('email')?.disable();
    } else {
      this.playerForm.disable();
    }
  }

  cancelEdit(): void {
    if (this.profileData) {
      this.playerForm.patchValue({
        nombreJugador: this.profileData.nombreJugador,
        email: this.profileData.email,
        telefonoJugador: (this.profileData as any).telefono,
        fotoPerfil: this.profileData.fotoPerfil,
        categoria: this.profileData.categoria,
        posicion: this.profileData.posicion
      });
    }
    this.toggleEditMode();
  }

  onSubmit(): void {
    if (this.playerForm.invalid) {
      this.notificationService.warn('Por favor, completa los campos requeridos.', 'Formulario Inválido');
      this.playerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    let formData: any = this.playerForm.getRawValue();

    formData = {
      nombre: formData.nombreJugador,
      categoria: formData.categoria,
      posicion: formData.posicion,
      fotoPerfil: formData.fotoPerfil,
      telefono: formData.telefonoJugador,
    };

    this.profileService.updateMyProfile(formData).subscribe({
      next: () => {
        this.notificationService.success('Perfil actualizado con éxito.', 'Actualización Exitosa');
        this.isEditMode = false;
        location.reload();
        this.loadProfile();
        this.router.navigate(['/player/home']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.playerForm.enable();
        this.playerForm.get('email')?.disable();

        if (err.status === 401) {
          this.notificationService.error('Tu sesión ha expirado. Por favor, vuelve a iniciar sesión.', 'Sesión expirada');
          this.router.navigate(['/login']);
        } else {
          console.error('Error al actualizar el perfil del jugador:', err);
          this.notificationService.error(err.error?.message || 'Hubo un error al guardar los cambios.', 'Error al Guardar');
        }
      }
    });
  }

  get f() {
    return this.playerForm.controls;
  }
}
