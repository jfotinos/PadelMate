import { Routes } from '@angular/router';

import { Home } from './layout/home/home';
import { LayoutComponent } from './layout/layout/layout';

import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';

import { HomePlayer } from './features/home/home-player/home-player/home-player';
import { PlayerProfileComponent } from './features/jugador/pages/profile-player/profile-player';
import { MisReservasComponent } from './features/jugador/pages/reservas/mis-reservas.component';

import { HomeClub } from './features/home/home-club/home-club';
import { ProfileClubComponent } from './features/club/pages/profile-club/profile-club';
import { Calendario } from './features/club/pages/calendario/calendario';
import { GestionTurnosComponent } from './features/club/pages/gestion-turnos/gestion-turnos.component';

import { CanchasPageComponent } from './features/canchas/components/pages/canchas-page';

import { authGuard } from './core/guards/auth.guard';
import { Admin } from './features/admin/admin';
import { adminGuard } from './core/guards/admin.guard';
import { HorariosComponent } from './features/club/pages/gestion-horario/horarios.component';
import { CanchaComponent } from './features/club/pages/gestion-cancha/cancha.component';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: LayoutComponent,
    canActivateChild: [authGuard],
    children: [

      { path: 'admin/users', component: Admin },
      
      { path: 'club/home', component: HomeClub },
      { path: 'club/mis-reservas', component: GestionTurnosComponent },
      { path: 'club/horarios/:idClub', component: HorariosComponent },
      { path: 'club/canchas/:idClub', component: CanchaComponent },

      { path: 'club/me', component: ProfileClubComponent },
      
      { path: 'player/home', component: HomePlayer },
      { path: 'player/me', component: PlayerProfileComponent },
      { path: 'player/mis-reservas', component: MisReservasComponent },

      

      { path: 'canchas', component: CanchasPageComponent },
      { path: 'canchas/reserva/:idClub', component: Calendario },
    ],
  },

  { path: '**', redirectTo: '/home' },
];
