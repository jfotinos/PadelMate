import { inject } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { Router } from "@angular/router";

export const unauthGuard = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const currentRole = auth.getCurrentRole();

    if (currentRole) {
        return router.createUrlTree(['/home']);
    }

    return true;
};