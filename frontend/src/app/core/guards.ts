import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/admin/login']);
};

export const docteurGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) return router.createUrlTree(['/admin/login']);
  // Le secretariat gere les rendez-vous, sans modifier les parametres/contenus (spec. A8).
  return auth.isDocteur() ? true : router.createUrlTree(['/admin/rendez-vous']);
};
