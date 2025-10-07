import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
    standalone: true,
    selector: 'app-login',
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './login.html',
    styleUrls: ['./login.scss']
    })
    export class LoginComponent {
    loginForm: any;
    loading = false;
    error: string | null = null;

    constructor(private fb: FormBuilder, private auth: LoginService, private router: Router) {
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

<<<<<<< Updated upstream
    this.auth.login(this.loginForm.value).subscribe({
        next: () => this.router.navigate(['/home']),
=======
        this.auth.login(this.loginForm.value).subscribe({
        next: (res) => {
            this.router.navigate(['/home']);
        },
>>>>>>> Stashed changes
        error: (err) => {
            this.error = err?.error?.message || 'Credenciales inválidas';
            this.loading = false;
        },
        complete: () => (this.loading = false)
    });
    }
}