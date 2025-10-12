import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, map, catchError, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserRole } from '../../shared/models/role.enum';
import { NotificationService } from './notification.service';

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    //El rol jugador por defecto
    private userRoleSubject = new BehaviorSubject<UserRole>(UserRole.Jugador);

    //Para que los componentes se suscriban
    public UserRole$ = this.userRoleSubject.asObservable();

    private loggedIn = false;
    
    constructor(
        private http: HttpClient,
        private router: Router,
        private notif: NotificationService,
        ){}

    
    
    login(role: UserRole) {
        this.userRoleSubject.next(role);
        console.log(`Usuario logueado como: ${role}`);
    }

    //para obtener el rol actual
    getCurrentRole(): UserRole {
        return this.userRoleSubject.value;
    }

    checkAuth(): Observable<boolean> {
        return this.http.get('/api/auth/me', { withCredentials: true }).pipe(
            map(() => {
                this.loggedIn = true;
                return true;
            }),
            catchError(() => {
                this.loggedIn = false;
                return of(false);
            })
        );
    }

    logout(): Observable<void> {
        return this.http.post<void>('/api/auth/logout', {}, { withCredentials: true }).pipe(
            tap(() => this.clearLocal()),
            catchError((err) => {
                this.clearLocal();
                return of(void 0);
            })
        );
    }

    private clearLocal() {
        this.loggedIn = false;
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }

    isLoggedInLocal(): boolean {
        return this.loggedIn;
    }
}