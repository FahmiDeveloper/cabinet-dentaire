import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();
  const r = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  const router = inject(Router);
  return next(r).pipe(catchError((err: HttpErrorResponse) => {
    if (err.status === 401 && req.url.includes('/api/admin')) { auth.logout(); router.navigate(['/admin/login']); }
    return throwError(() => err);
  }));
};

export function errorMessage(err: unknown): string {
  const e = err as any;
  return e?.error?.message || e?.message || 'Une erreur est survenue. Veuillez réessayer.';
}
