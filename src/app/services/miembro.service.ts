import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Miembro {
  id?: number;
  nombres: string;
  apellidos: string;
  numero_identidad: string;
  correo: string;
  numero_contacto: string;
  sexo: 'M' | 'F';
  proyecto: number;
  rol: 'ADMIN' | 'DEV' | 'QA' | 'PM';
}

@Injectable({
  providedIn: 'root'
})
export class MiembroService {
  private apiUrl = `${environment.apiUrl}/miembros/`;

  constructor(private http: HttpClient) { }

  getMiembros(): Observable<Miembro[]> {
    return this.http.get<Miembro[]>(this.apiUrl);
  }

  getMiembro(id: number): Observable<Miembro> {
    return this.http.get<Miembro>(`${this.apiUrl}${id}/`);
  }

  createMiembro(miembro: Miembro): Observable<Miembro> {
    return this.http.post<Miembro>(this.apiUrl, miembro);
  }

  updateMiembro(id: number, miembro: Miembro): Observable<Miembro> {
    return this.http.put<Miembro>(`${this.apiUrl}${id}/`, miembro);
  }

  deleteMiembro(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`);
  }
} 