import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { NotificationService } from '../../../../core/services/notification.service'; 

@Component({
    standalone: true,
    selector: 'app-login',
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './login.html',
    styleUrls: ['./login.scss']
})
export class LoginComponent {
    loginForm: FormGroup;
    loading = false;
    error: string | null = null;

    constructor(private fb: FormBuilder, private auth: LoginService, private router: Router, private notif: NotificationService) { // <-- inyectado
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required]]
        });
    }

    submit(): void {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }
        this.loading = true;
        this.error = null;

        this.auth.login(this.loginForm.value).subscribe({
            next: (res) => {
                this.notif.success('Bienvenido de nuevo', res?.message || 'Login exitoso');
                this.router.navigate(['/home']);
            },
            error: (err) => {
                this.error = err?.error?.message || 'Credenciales inválidas';
                this.notif.error(this.error ?? 'Credenciales inválidas', 'Login fallido');
                this.loading = false;
            },
            complete: () => (this.loading = false)
        });
    }
}