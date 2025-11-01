import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { map, catchError } from 'rxjs/operators';

export interface Tarea {
  id?: number;
  nombre: string;
  descripcion: string;
  responsable: number;
  proyecto: number;
  fecha_inicio: string;
  fecha_fin: string;
  estado: 'NUEVA' | 'ASIGNADA' | 'ACEPTADA' | 'RESUELTA' | 'CERRADA';
}

@Injectable({
  providedIn: 'root'
})
export class TareaService {
  private apiUrl = `${environment.apiUrl}/tareas/`;

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse) {
    console.error('Error completo:', error);
    console.error('Error status:', error.status);
    console.error('Error message:', error.message);
    console.error('Error response:', error.error);
    
    let errorMessage = 'Error desconocido';
    if (error.error?.detail) {
      errorMessage = error.error.detail;
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (typeof error.error === 'string') {
      errorMessage = error.error;
    }

    return throwError(() => new Error(errorMessage));
  }

  getTareas(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getTarea(id: number): Observable<Tarea> {
    return this.http.get<Tarea>(`${this.apiUrl}${id}/`).pipe(
      catchError(this.handleError)
    );
  }

  createTarea(tarea: Tarea): Observable<Tarea> {
    const tareaData = {
      nombre: tarea.nombre.trim(),
      descripcion: tarea.descripcion.trim(),
      responsable: Number(tarea.responsable),
      proyecto: Number(tarea.proyecto),
      fecha_inicio: tarea.fecha_inicio,
      fecha_fin: tarea.fecha_fin,
      estado: tarea.estado
    };

    console.log('Creando tarea con datos:', JSON.stringify(tareaData, null, 2));
    console.log('URL:', this.apiUrl);

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.post<Tarea>(this.apiUrl, tareaData, { 
      headers,
      observe: 'response'
    }).pipe(
      map(response => response.body as Tarea),
      catchError(this.handleError)
    );
  }

  updateTarea(id: number, tarea: Tarea): Observable<Tarea> {
    const tareaData = {
      nombre: tarea.nombre.trim(),
      descripcion: tarea.descripcion.trim(),
      responsable: Number(tarea.responsable),
      proyecto: Number(tarea.proyecto),
      fecha_inicio: tarea.fecha_inicio,
      fecha_fin: tarea.fecha_fin,
      estado: tarea.estado
    };

    console.log('Actualizando tarea con datos:', JSON.stringify(tareaData, null, 2));
    console.log('URL:', `${this.apiUrl}${id}/`);

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    });

    return this.http.put<Tarea>(`${this.apiUrl}${id}/`, tareaData, { 
      headers,
      observe: 'response'
    }).pipe(
      map(response => response.body as Tarea),
      catchError(this.handleError)
    );
  }

  deleteTarea(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      catchError(this.handleError)
    );
  }

  exportarPDF(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}exportar_pdf/`, { responseType: 'blob' }).pipe(
      catchError(this.handleError)
    );
  }

  exportarExcel(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}exportar_excel/`, { responseType: 'blob' }).pipe(
      catchError(this.handleError)
    );
  }
} 