import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBuilding, faPencilAlt, faSave, faTimes, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { HttpErrorResponse } from '@angular/common/http';

import { NotificationService } from '../../../../core/services/notification.service';
import { ProfileService, ProfileResponse } from '../../../../core/services/profile.service';

@Component({
  selector: 'app-perfil-club',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule],
  templateUrl: './profile-club.html',
  styleUrls: ['./profile-club.scss']
})
export class ProfileClubComponent implements OnInit {

  clubForm!: FormGroup;
  isLoading = false;
  isEditMode = false;
  profileData: ProfileResponse | null = null;

  faBuilding = faBuilding;
  faPencilAlt = faPencilAlt;
  faSave = faSave;
  faTimes = faTimes;
  faSpinner = faSpinner;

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
    this.clubForm = this.fb.group({
      nombreClub: ['', [Validators.required, Validators.minLength(3)]],
      email: [{ value: '', disabled: true }],
      telefono: ['', [Validators.pattern('^[0-9+\\-()\\s]+$')]],
      direccion: [''],
      reglasBasicas: [''],
      precioBase: [''],
      correoContacto: [''],
      reglasCancelacionAdmision: ['']
    });
    this.clubForm.disable();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.profileService.getMyProfile().subscribe({
      next: (data) => {
        if (data.rol === 'club') {
          this.profileData = data;

          this.clubForm.patchValue({
            nombreClub: data.nombreClub,
            email: data.email,
            telefono: data.telefono,
            direccion: data.direccion,
            reglasBasicas: data.reglasBasicas,
            precioBase: data.precioBase,
            correoContacto: data.correoContacto,
            reglasCancelacionAdmision: data.reglasCancelacionAdmision
          });
        } else {
          this.notificationService.error('El perfil actual no corresponde a un club.', 'Error de Rol');
        }

        this.isLoading = false;
        this.clubForm.disable();
      },
      error: (err) => {
        console.error('Error al cargar el perfil del club:', err);
        this.notificationService.error('No se pudo cargar el perfil del club.', 'Error de Carga');
        this.isLoading = false;
      }
    });
  }

  toggleEditMode(): void {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.clubForm.enable();
      this.clubForm.get('email')?.disable();
    } else {
      this.clubForm.disable();
    }
  }

  cancelEdit(): void {
    if (this.profileData) {
      this.clubForm.patchValue({
        nombreClub: this.profileData.nombreClub,
        email: this.profileData.email,
        telefono: this.profileData.telefono,
        direccion: this.profileData.direccion,
        reglasBasicas: this.profileData.reglasBasicas,
        precioBase: this.profileData.precioBase,
        correoContacto: this.profileData.correoContacto,
        reglasCancelacionAdmision: this.profileData.reglasCancelacionAdmision
      });
    }
    this.toggleEditMode();
  }

  onSubmit(): void {
    if (this.clubForm.invalid) {
      this.notificationService.warn('Por favor, completa los campos requeridos.', 'Formulario Inválido');
      this.clubForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    let formData: any = this.clubForm.getRawValue();

    // Mapeo de nombres esperados por el backend
    formData = {
      nombre: formData.nombreClub,
      direccion: formData.direccion,
      telefono: formData.telefono,
      reglasBasicas: formData.reglasBasicas,
      precioBase: formData.precioBase,
      correoContacto: formData.correoContacto,
      reglasCancelacionAdmision: formData.reglasCancelacionAdmision
    };

    this.profileService.updateMyProfile(formData).subscribe({
      next: () => {
        this.notificationService.success('Perfil actualizado con éxito.', 'Actualización Exitosa');
        this.isEditMode = false;
        this.loadProfile();
        this.router.navigate(['/club/home']);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.clubForm.enable();
        this.clubForm.get('email')?.disable();

        if (err.status === 401) {
          this.notificationService.error('Tu sesión ha expirado. Por favor, vuelve a iniciar sesión.', 'Sesión expirada');
          this.router.navigate(['/login']);
        } else {
          console.error('Error al actualizar el perfil del club:', err);
          this.notificationService.error(err.error?.message || 'Hubo un error al guardar los cambios.', 'Error al Guardar');
        }
      }
    });
  }

  get f() {
    return this.clubForm.controls;
  }
}
