import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { RegisterComponent } from './features/auth/pages/register/register';
import { LayoutComponent } from './layout/layout/layout';
import { PerfilJugadorComponent } from './features/perfil-jugador/perfil-jugador';
import { PerfilClubComponent } from './features/perfil-club/perfil-club';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home},
    { path: 'register', component: RegisterComponent },
    {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'perfil-jugador', component: PerfilJugadorComponent },
      { path: 'perfil-club', component: PerfilClubComponent },
    ],
  },
];
