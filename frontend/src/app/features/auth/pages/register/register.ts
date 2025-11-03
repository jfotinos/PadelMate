import { Component, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { RegisterService, RegisterRequest } from '../../services/register.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class RegisterComponent {
  isLoading = false;
  errorMessage = '';
  registerForm;

  constructor(private fb: FormBuilder, private registerService: RegisterService, private router: Router, private cdr: ChangeDetectorRef, private notif: NotificationService) {
    this.registerForm = this.fb.group(
      {
        nombre: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmarPassword: ['', Validators.required],
        rol: ['jugador', Validators.required], // Valor por defecto: 'jugador'
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(group: AbstractControl) {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmarPassword')?.value;
    return password === confirm ? null : { notMatching: true };
  }

  goBack() {
    window.history.back();
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.errorMessage = '';

    const formValue = this.registerForm.value;
    const registerData: RegisterRequest = {
      nombre: formValue.nombre || '',
      email: formValue.email || '',
      password: formValue.password || '',
      rol: formValue.rol as 'jugador' | 'club',
    };

    this.registerService.register(registerData).subscribe({
      next: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
        this.notif.success('Por favor, inicia sesión.', 'Registro exitoso'); 
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error en el registro. Inténtalo de nuevo.';
        this.cdr.detectChanges();
        this.notif.error(this.errorMessage, 'Registro fallido'); 
      }
    });
  }
}
