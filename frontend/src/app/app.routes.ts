import { Routes } from '@angular/router';
import { Home } from './layout/home/home';
import { RegisterComponent } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home},
    { path: 'register', component: RegisterComponent },
    { path: 'login', component: LoginComponent }
];