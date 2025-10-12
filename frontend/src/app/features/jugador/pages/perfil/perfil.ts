import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-perfil-jugador',
  standalone: true,
  imports: [
    CommonModule,         
    ReactiveFormsModule
  ],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.scss']
})
export class PerfilJugadorComponent implements OnInit {

  perfilForm!: FormGroup; 

  constructor(private fb: FormBuilder, private notif: NotificationService) { }

  ngOnInit(): void {
    this.perfilForm = this.fb.group({
      nombreCompleto: ['Juan Pérez', Validators.required],
      correoElectronico: ['juan.perez@email.com', [Validators.required, Validators.email]],
      telefono: ['+543516203594', Validators.required]
    });
  }

  guardarPerfil(): void {
    if (this.perfilForm.valid) {
      console.log('Datos a guardar:', this.perfilForm.value);
      this.notif.success('Perfil actualizado exitosamente!', 'Guardado'); 
    } else {
      this.notif.error('Por favor, revisa todos los campos.', 'Error al guardar'); 
    }
  }

  jugador = {
    nombre: 'Juan Pérez',
    puntuacion: [true, true, true, true, false] 
  };
}