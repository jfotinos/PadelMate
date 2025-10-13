import { Routes } from '@angular/router';

// Layouts y componentes base
import { Home } from './layout/home/home';
import { LayoutComponent } from './layout/layout/layout';

// Auth
import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';

// Player
import { HomePlayer } from './features/home/home-player/home-player/home-player';
import { PlayerProfileComponent } from './features/profile-player/profile-player';
import { MisReservasComponent } from './features/jugador/pages/reservas/mis-reservas.component';

// Club
import { HomeClub } from './features/home/home-club/home-club';
import { ProfileClubComponent } from './features/profile-club/profile-club';
import { Calendario } from './features/club/pages/calendario/calendario';

// Canchas
import { CanchasPageComponent } from './features/canchas/components/pages/canchas-page';

// Guard
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      // Inicio según tipo de usuario
      { path: 'player/home', component: HomePlayer },
      { path: 'club/home', component: HomeClub },

      // Player
      { path: 'player/me', component: PlayerProfileComponent },
      { path: 'player/mis-reservas', component: MisReservasComponent },

      // Club
      { path: 'club/me', component: ProfileClubComponent },
      { path: 'club/calendario', component: Calendario },

      // Común
      { path: 'canchas', component: CanchasPageComponent },
    ],
  },

  // Fallback
  { path: '**', redirectTo: '/home' },
];
