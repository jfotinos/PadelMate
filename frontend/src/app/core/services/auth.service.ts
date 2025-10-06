import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserRole } from '../../shared/models/role.enum';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
    //El rol jugador por defecto
    private userRoleSubject = new BehaviorSubject<UserRole>(UserRole.Jugador);

    //Para que los componentes se suscriban
    public UserRole$ = this.userRoleSubject.asObservable();

    constructor(){
        // this.userRoleSubject.next(UserRole.Club);
    }

    login(role: UserRole){
        this.userRoleSubject.next(role);
        console.log(`Usuario logueado como: ${role}`);
    }

    //para obtener el rol actual
    getCurrentRole(): UserRole {
        return this.userRoleSubject.value;
    }
}