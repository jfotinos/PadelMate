import { inject } from "@angular/core"
import { AuthService } from "../services/auth.service"
import { CanActivateFn, Router } from "@angular/router";

export const authGuard: CanActivateFn = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const currentRole = auth.getCurrentRole();
    if (currentRole) {
        return true;
    }

    return router.createUrlTree(['/login']);
}