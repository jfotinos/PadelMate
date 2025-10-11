import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { LayoutComponent } from './layout/layout/layout';
import { PlayerProfileComponent } from './features/profile-player/profile-player';
import { ProfileClubComponent } from './features/profile-club/profile-club';
import { MisReservasComponent } from './features/jugador/pages/reservas/mis-reservas.component';
import { HomePlayer } from './features/home/home-player/home-player/home-player';

import { authGuard } from './core/guards/auth.guard';
import { unauthGuard } from './core/guards/unauthGuard';
import { roleGuard } from './core/guards/role-guard';
import { UserRole } from './shared/models/role.enum';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home},
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent },
    {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'player/me', component: PlayerProfileComponent, canActivate: [roleGuard([UserRole.Jugador])] },
      { path: 'club/me', component: ProfileClubComponent, canActivate: [roleGuard([UserRole.Club])] },
      { path: 'player/mis-reservas', component: MisReservasComponent, canActivate: [roleGuard([UserRole.Jugador])] },
      { path: 'player/home', component: HomePlayer, canActivate: [roleGuard([UserRole.Jugador])] },
    ],
  },
];

