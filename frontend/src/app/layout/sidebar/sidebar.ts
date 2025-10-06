import { Component, Input  } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHome, faCalendarAlt, faSearch, faUser } from '@fortawesome/free-solid-svg-icons'; 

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

   faHome = faHome;
  faCalendarAlt = faCalendarAlt;
  faSearch = faSearch;
  faUser = faUser;
  
  getLinks() {
    if (this.rol === 'club') {
      return [
        { path: '/inicio', label: 'Inicio', icon: this.faHome },
        { path: '/reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/perfil', label: 'Perfil', icon: this.faUser },
      ];
    } else {
      return [
        { path: '/inicio', label: 'Inicio', icon: this.faHome },
        { path: '/canchas', label: 'Canchas', icon: this.faSearch },
        { path: '/reservas', label: 'Reservas', icon: this.faCalendarAlt },
        { path: '/perfil', label: 'Perfil', icon: this.faUser },
      ];
    }
  }
}