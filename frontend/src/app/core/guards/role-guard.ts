import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { UserRole } from '../../shared/models/role.enum';
import { AuthService } from '../services/auth.service';

export const roleGuard: (allowedRoles: UserRole[]) => CanActivateFn =
  (allowedRoles) => () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const currentRole = auth.getCurrentRole();

    if (allowedRoles.includes(currentRole)) {
      return true;
    }

    return router.createUrlTree(['/home']);
  };
