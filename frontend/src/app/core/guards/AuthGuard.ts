import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, take, catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate, CanActivateChild {
    constructor(private auth: AuthService, private router: Router) {}

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
        console.log('[AuthGuard] canActivate -> checking auth for', state.url);
        return this.auth.checkAuth().pipe(
        take(1), 
        map(isAuth => {
            if (isAuth) return true;
            console.log('[AuthGuard] not authenticated, redirect to /login');
            return this.router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
        }),
        catchError(() => {
            return of(this.router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } }));
        })
        );
    }

    canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> {
        console.log('[AuthGuard] canActivateChild ->', state.url);
        return this.canActivate(childRoute, state);
    }
}