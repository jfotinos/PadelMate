import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserRole } from '../../shared/models/role.enum';
import { NotificationService } from './notification.service';
import { environment } from '../../../../enviroments/enviroments';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    //El rol jugador por defecto
    private userRoleSubject = new BehaviorSubject<UserRole>(UserRole.Jugador);

    //Para que los componentes se suscriban
    public UserRole$ = this.userRoleSubject.asObservable();

    private authState = new BehaviorSubject<boolean>(false);
    public isAuthenticated$ = this.authState.asObservable();

    private loggedIn = false;

    private apiBaseUrl = environment.apiUrl;
    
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

    markAuthenticated() {
        this.loggedIn = true;
        this.authState.next(true);
    }

    checkAuth(): Observable<boolean> {
        if (this.authState.getValue()) {
            return of(true);
        }

        return this.http.get(`${this.apiBaseUrl}/auth/me`, { withCredentials: true }).pipe(
            map(() => {
                this.loggedIn = true;
                this.authState.next(true);
                return true;
            }),
            catchError(() =>
                this.http.post(`${this.apiBaseUrl}/auth/refresh`, {}, { withCredentials: true }).pipe(
                    switchMap(() => this.http.get(`${this.apiBaseUrl}/auth/me`, { withCredentials: true }).pipe(
                        map(() => {
                            this.loggedIn = true;
                            this.authState.next(true);
                            return true;
                        }),
                        catchError(() => {
                            this.loggedIn = false;
                            this.authState.next(false);
                            return of(false);
                        })
                    )),
                    catchError(() => {
                        this.loggedIn = false;
                        this.authState.next(false);
                        return of(false);
                    })
                )
            )
        );
    }

    logout(): Observable<void> {
        return this.http.post<void>(`${this.apiBaseUrl}/auth/logout`, {}, { withCredentials: true }).pipe(
            tap(() => this.clearLocal()),
            catchError((err) => {
                this.clearLocal();
                return of(void 0);
            })
        );
    }

    private clearLocal() {
        this.loggedIn = false;
        this.authState.next(false);
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    }

    isLoggedInLocal(): boolean {
        return this.loggedIn;
    }
}