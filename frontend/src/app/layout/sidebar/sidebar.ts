import { Component, OnInit, inject, afterNextRender } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faHome,
  faCalendarAlt,
  faSearch,
  faUser,
  faSignOutAlt,
  faClock,
  faTableTennisPaddleBall


} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { Router } from '@angular/router';
import { ProfileService, ProfileResponse } from '../../core/services/profile.service';
import { UserRole } from '../../shared/models/role.enum';

interface SidebarLink {
  path: string;
  label: string;
  icon: any;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, FontAwesomeModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class SidebarComponent implements OnInit {
  private auth = inject(AuthService);
  private notif = inject(NotificationService);
  private router = inject(Router);
  private profileService = inject(ProfileService);

  profile: ProfileResponse | null = null;
  isLoadingProfile = true;

  faHome = faHome;
  faCalendarAlt = faCalendarAlt;
  faSearch = faSearch;
  faUser = faUser;
  faSignOutAlt = faSignOutAlt;
  faTableTennisPaddleBall = faTableTennisPaddleBall;
  faClock = faClock;

  constructor() {
    // Esto carga el perfil después de la primera renderización
    afterNextRender(() => {
      this.loadProfileData();
    });
  }

  ngOnInit(): void {
    this.loadProfileData();
  }

  loadProfileData(): void {
    this.isLoadingProfile = true;
    this.profileService.getMyProfile().subscribe({
      next: (data) => {
        this.profile = data;
        this.isLoadingProfile = false;
      },
      error: (err) => {
        console.error('Error cargando perfil en sidebar:', err);
        if (err.status === 401) {
          this.notif.error('Sesión no válida. Por favor, inicia sesión nuevamente.');
          this.router.navigateByUrl('/login');
        } else {
          this.notif.error('No se pudo cargar tu información de usuario.');
        }
        this.isLoadingProfile = false;
      },
    });
  }

  getLinks(): SidebarLink[] {
    if (this.isLoadingProfile || !this.profile) {
      return [];
    }

    const rol = this.profile.rol.toLowerCase();

    if (rol === 'club') {
      return [
        { path: '/club/home', label: 'Inicio', icon: this.faHome },
        { path: '/club/mis-reservas', label: 'Gestión', icon: this.faCalendarAlt },
        { path: `/canchas/reserva/${this.profile.idClub}`, label: 'Reservar', icon: this.faSearch },
        { path: '/club/me', label: 'Perfil', icon: this.faUser },
        { path: `/club/horarios/${this.profile.idClub}`, label: 'Horarios', icon: this.faClock },
        { path: `/club/canchas/${this.profile.idClub}`, label: 'Canchas', icon: this.faTableTennisPaddleBall },
      ];
    } else if (rol === 'jugador') {
      return [
        { path: '/player/home', label: 'Inicio', icon: this.faHome },
        { path: '/canchas', label: 'Canchas', icon: this.faSearch },
        { path: '/player/mis-reservas', label: 'Mis Reservas', icon: this.faCalendarAlt },
        { path: '/player/me', label: 'Perfil', icon: this.faUser },
      ];
    } else if (rol === 'admin') {
      return [
        { path: '/admin/users', label: 'Usuarios', icon: this.faUser },
      ];
    } else {
      this.notif.error('Rol de usuario no reconocido.');
      return [];
    }
  }

  logout() {
    const ok = confirm('¿Querés cerrar sesión?');
    if (!ok) return;

    this.auth.logout().subscribe({
      next: () => {
        this.notif.success('Sesión cerrada', 'Hasta luego');
        this.router.navigate(['/login']);
      },
      error: () => {
        this.notif.error('No se pudo cerrar sesión en el servidor');
        this.router.navigate(['/login']);
      },
    });
  }

  goHome() {
    if (!this.profile) {
      this.router.navigate(['/home']);
      return;
    }

    const rol = this.profile.rol?.toLowerCase();
    if (rol === 'club') this.router.navigate(['/club/home']);
    else if (rol === 'jugador') this.router.navigate(['/player/home']);
    else if (rol === 'admin') this.router.navigate(['/admin/users'])
    else this.router.navigate(['/home']);
  }
}
