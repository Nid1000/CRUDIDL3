import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { URLS } from '../Constants/url.constants';
import { UiFeedbackService } from '../services/ui/ui-feedback.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const uiFeedbackService = inject(UiFeedbackService);
  const token = sessionStorage.getItem('token');
  const isAuthRequest = req.url.startsWith(URLS.auth);

  const request = token && !isAuthRequest
    ? req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      })
    : req;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 || error.status === 403) {
        sessionStorage.removeItem('token');
        uiFeedbackService.setError('Tu sesion expiro o no tienes acceso. Inicia sesion nuevamente.');
        void router.navigate(['/']);
      } else {
        const message =
          (typeof error.error?.message === 'string' && error.error.message) ||
          'No fue posible completar la solicitud.';
        uiFeedbackService.setError(message);
      }

      return throwError(() => error);
    })
  );
};
