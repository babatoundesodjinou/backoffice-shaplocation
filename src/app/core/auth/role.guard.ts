import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from './auth.service';
import { ToastService } from '../../shared/components/toast/toast.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);
  const roles = (route.data?.['roles'] as string[] | undefined) ?? [];

  if (auth.hasRole(roles)) {
    return true;
  }

  toast.warning('Accès non autorisé');
  return router.createUrlTree(['/backoffice']);
};
