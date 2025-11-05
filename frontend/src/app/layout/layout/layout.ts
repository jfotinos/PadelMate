import { Component, Input } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar';
import { FooterComponent } from '../footer/footer';
import { NotificationService } from '../../core/services/notification.service';
import { AuthService } from '../../core/services/auth.service';


@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    SidebarComponent,
    FooterComponent
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.scss']
})
export class LayoutComponent {
  @Input() user: any;
  constructor(
    private auth: AuthService,
    private notif: NotificationService,
    private router: Router,
  ) {}

  shouldShowLayout(): boolean {
    const hiddenRoutes = ['/', '/login', '/register'];
    return !hiddenRoutes.includes(this.router.url);
  }

  onLogout() {
    const ok = confirm('¿Querés cerrar sesión?');
    if (!ok) return;

    this.auth.logout().subscribe(() => {
      this.notif.success('Sesión cerrada', 'Hasta luego');
      this.router.navigate(['/login']); 
    });
  }
}