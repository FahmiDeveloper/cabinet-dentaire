import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  if (token && req.url.includes('/api/admin')) {
    return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  }
  return next(req);
};

/** 401 sur l'administration -> retour a la connexion. */
export const unauthorizedInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return next(req).pipe(catchError((err) => {
    if (err.status === 401 && req.url.includes('/api/admin') && !req.url.includes('/auth/login')) {
      auth.logout();
      router.navigateByUrl('/admin/login');
    }
    return throwError(() => err);
  }));
};

/** Petit helper : message d'erreur affiche a l'utilisateur depuis le backend ou le reseau. */
export function errorMessage(err: any, fallback = 'Une erreur est survenue. Verifiez votre connexion puis reessayez.'): string {
  if (err?.error?.error) return err.error.error;
  if (err?.status === 0) return 'Backend injoignable : demarrez le serveur Spring Boot (port 8080) puis reessayez.';
  if (err?.status === 403) return 'Acces refuse (docteur uniquement).';
  return fallback;
}
