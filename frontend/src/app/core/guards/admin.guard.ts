import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../shared/models/role.enum';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const role = auth.getCurrentRole?.() ?? localStorage.getItem('userRole');

  if (String(role).toLowerCase() === String(UserRole.Admin).toLowerCase()) {
    return true;
  }

  router.navigateByUrl('/home');
  return false;
};
