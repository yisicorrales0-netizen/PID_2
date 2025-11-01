import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, tap, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Router } from '@angular/router';

export interface AuthToken {
  access: string;
  refresh: string;
}

export interface Usuario {
  username: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}`;
  private tokenKey = 'access_token';
  private refreshTokenKey = 'refresh_token';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.isAuthenticatedSubject.next(!!this.getToken());
  }

  login(username: string, password: string): Observable<any> {
    console.log('Intentando login con:', { username });
    return this.http.post(`${this.apiUrl}/token/`, { username, password })
      .pipe(
        tap((response: any) => {
          console.log('Respuesta del login:', response);
          this.setTokens(response.access, response.refresh);
          this.isAuthenticatedSubject.next(true);
        }),
        catchError(this.handleError)
      );
  }

  refreshToken(): Observable<any> {
    const refresh = this.getRefreshToken();
    if (!refresh) {
      this.logout();
      return throwError(() => new Error('No refresh token available'));
    }

    return this.http.post(`${this.apiUrl}/token/refresh/`, { refresh })
      .pipe(
        tap((response: any) => {
          this.setTokens(response.access, refresh);
        }),
        catchError(this.handleError)
      );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  register(userData: Usuario): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios/`, userData)
      .pipe(catchError(this.handleError));
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  private setTokens(access: string, refresh: string): void {
    localStorage.setItem(this.tokenKey, access);
    localStorage.setItem(this.refreshTokenKey, refresh);
  }

  isAuthenticated(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }

  private getHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  getUserData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios/me/`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  getUser(): any {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      return null;
    }
    try {
      return JSON.parse(userStr);
    } catch (e) {
      console.error('Error al parsear datos del usuario:', e);
      return null;
    }
  }

  private handleError(error: HttpErrorResponse) {
    console.error('Error en AuthService:', error);
    let errorMessage = 'Ha ocurrido un error';
    
    if (error.status === 0) {
      errorMessage = 'No se pudo conectar con el servidor. Verifica que el servidor Django esté en ejecución.';
    } else if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = error.error?.detail || `Código de error: ${error.status}`;
    }
    
    return throwError(() => new Error(errorMessage));
  }
} 