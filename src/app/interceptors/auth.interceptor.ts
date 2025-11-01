import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();

    console.log('Interceptor - URL:', req.url);
    console.log('Interceptor - Método:', req.method);
    console.log('Interceptor - Token:', token);
    console.log('Interceptor - Body:', req.body);

    if (token) {
      const cloned = req.clone({
        headers: req.headers.set('Authorization', `Bearer ${token}`)
      });
      console.log('Interceptor - Headers:', cloned.headers);
      
      return next.handle(cloned).pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Interceptor - Error completo:', error);
          console.error('Interceptor - Error status:', error.status);
          console.error('Interceptor - Error message:', error.message);
          console.error('Interceptor - Error response:', error.error);
          
          if (error.status === 401) {
            console.log('Interceptor - Token expirado, intentando refresh');
            const refreshToken = this.authService.getRefreshToken();
            
            if (refreshToken) {
              return this.authService.refreshToken().pipe(
                switchMap(response => {
                  console.log('Interceptor - Nuevo token recibido:', response);
                  const newCloned = req.clone({
                    headers: req.headers.set('Authorization', `Bearer ${response.access}`)
                  });
                  return next.handle(newCloned);
                }),
                catchError(refreshError => {
                  console.error('Interceptor - Error en refresh:', refreshError);
                  this.authService.logout();
                  this.router.navigate(['/login']);
                  return throwError(() => refreshError);
                })
              );
            } else {
              console.log('Interceptor - No hay refresh token');
              this.authService.logout();
              this.router.navigate(['/login']);
              return throwError(() => error);
            }
          }
          return throwError(() => error);
        })
      );
    }

    return next.handle(req);
  }
} 