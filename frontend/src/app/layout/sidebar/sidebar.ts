import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHome, faCalendarAlt, faSearch, faUser, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { Router } from '@angular/router';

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
  styleUrl: './sidebar.scss'
})
export class SidebarComponent {
  @Input() rol: 'club' | 'jugador' | undefined;

  userName: string = 'Juan Perez';
  userEmail: string = 'juan.perez@gmail.com';

  faHome = faHome;
  faCalendarAlt = faCalendarAlt;
  faSearch = faSearch;
  faUser = faUser;
  faSignOutAlt = faSignOutAlt;

  constructor(
    private auth: AuthService,
    private notif: NotificationService,
    private router: Router
  ) { }

  getLinks(): SidebarLink[] {
    if (this.rol === 'club') {
      return [
        { path: '/home', label: 'Inicio', icon: this.faHome },
        { path: '/reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/club/me', label: 'Perfil', icon: this.faUser },
      ];
    } else if (this.rol === 'jugador') {
      return [
        { path: '/player/home', label: 'Inicio', icon: this.faHome },
        { path: '/canchas', label: 'Canchas', icon: this.faSearch },
        { path: '/player/mis-reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/player/me', label: 'Perfil', icon: this.faUser },
      ];
    } else if (this.rol === 'admin') {
      return [
        { path: '/admin/dashboard', label: 'Dashboard', icon: this.faHome },
        { path: '/admin/clubes', label: 'Clubes', icon: this.faSearch },
        { path: '/admin/jugadores', label: 'Jugadores', icon: this.faUser },
      ];
    } else {
      return [
        //momentaneo hasta que apliquemos roles
        //clubes
        { path: '/home', label: 'Inicio', icon: this.faHome },
        { path: '/reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/club/me', label: 'Perfil', icon: this.faUser },
        //jugadores
        { path: '/player/home', label: 'Inicio', icon: this.faHome },
        { path: '/canchas', label: 'Canchas', icon: this.faSearch },
        { path: '/player/mis-reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/player/me', label: 'Perfil', icon: this.faUser },
        //admin

      ];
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
      }
    });
  }
}
