import { Component } from '@angular/core';
import { FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { RegisterService, RegisterRequest } from '../../services/register.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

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

  constructor(private fb: FormBuilder, private registerService: RegisterService) {
    this.registerForm = this.fb.group(
      {
        nombre: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        contrasena: ['', [Validators.required, Validators.minLength(6)]],
        confirmarContrasena: ['', Validators.required],
        rol: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  passwordMatchValidator(group: AbstractControl) {
    const password = group.get('contrasena')?.value;
    const confirm = group.get('confirmarContrasena')?.value;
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
      contrasena: formValue.contrasena || '',
      rol: formValue.rol as 'jugador' | 'club',
    };

    this.registerService.register(registerData).subscribe({
      next: () => {
        this.isLoading = false;
        alert('Registro exitoso. Por favor, inicia sesión.');
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Error al registrar usuario';
      }
    });
  }
}
