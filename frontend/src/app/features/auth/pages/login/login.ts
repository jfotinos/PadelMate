import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { NotificationService } from '../../../../core/services/notification.service'; 
import { AuthService } from '../../../../core/services/auth.service';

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

    constructor(
        private fb: FormBuilder,
        private loginService: LoginService, 
        private router: Router,
        private route: ActivatedRoute,
        private notif: NotificationService,
        private authService: AuthService, 
    ) { 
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

        this.loginService.login(this.loginForm.value).subscribe({
            next: (res) => {
                this.authService.markAuthenticated();
                this.notif.success('Bienvenido de nuevo', res?.message || 'Login exitoso');

                if (res?.user) {
                    localStorage.setItem('user', JSON.stringify(res.user));
                }

                const userRole = res?.user?.role;
                if (userRole === 'club') {
                    this.router.navigateByUrl('/club/home');
                } else if (userRole === 'jugador') {
                    this.router.navigateByUrl('/player/home');
                } else {
                    this.router.navigateByUrl('/home');
                }
            },
            error: (err) => {
                this.error = err?.error?.message || 'Error desconocido';
                this.loading = false;
            }
        });
    }
}