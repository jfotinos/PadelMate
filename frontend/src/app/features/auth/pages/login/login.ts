import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { LoginService } from '../../services/login.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ProfileService } from '../../../../core/services/profile.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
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
    private profileService: ProfileService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  submit(): void {
    this.loginService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.authService.markAuthenticated();
        this.notif.success('Bienvenido de nuevo', res?.message || 'Login exitoso');

        if (res?.user) localStorage.setItem('user', JSON.stringify(res.user));

        let userRole = res?.user?.rol?.toString().toLowerCase();
        if (userRole === 'club' || userRole === 'jugador' || userRole === 'admin') {
          localStorage.setItem('userRole', userRole);
          console.log('User role after login:', userRole);
          this.redirectByRole(userRole);
          return;
        }

        this.profileService.getMyProfile().subscribe({
          next: (p) => {
            const role = p?.rol?.toString().toLowerCase();
            if (role === 'club' || role === 'jugador' || role === 'admin') {
              localStorage.setItem('userRole', role);
              console.log('User role (from profile):', role);
              this.redirectByRole(role);
            } else {
              this.router.navigateByUrl('/home');
            }
          },
          error: () => this.router.navigateByUrl('/home'),
        });
      },
      error: (err) => {
        this.error = err?.error?.message || 'Error desconocido';
        this.loading = false;
      },
    });
  }

  private redirectByRole(role: string) {
    if (role === 'club') this.router.navigateByUrl('/club/home');
    else if (role === 'jugador') this.router.navigateByUrl('/player/home');
    else if (role === 'admin') this.router.navigateByUrl('/admin/users')
    else this.router.navigateByUrl('/home');
  }
}
