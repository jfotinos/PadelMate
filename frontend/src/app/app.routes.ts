import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { LayoutComponent } from './layout/layout/layout';
import { PlayerProfileComponent } from './features/profile-player/profile-player';
import { ProfileClubComponent } from './features/profile-club/profile-club';
import { MisReservasComponent } from './features/jugador/pages/reservas/mis-reservas.component';
import { CanchasPageComponent } from './features/canchas/components/pages/canchas-page';
import { AuthGuard } from './core/guards/AuthGuard';
import { Calendario } from './features/club/pages/calendario/calendario';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivateChild: [AuthGuard],
    children: [
      { path: 'player/me', component: PlayerProfileComponent },
      { path: 'club/me', component: ProfileClubComponent },
      { path: 'player/mis-reservas', component: MisReservasComponent },
      { path: 'canchas', component: CanchasPageComponent },
      { path: 'club/calendario', component: Calendario },
    ],
  },
];