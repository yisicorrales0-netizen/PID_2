import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TareaService, Tarea } from '../../../services/tarea.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="fas fa-tasks"></i> Tareas</h2>
        <div class="btn-group">
          <button class="btn btn-success" (click)="exportarExcel()">
            <i class="fas fa-file-excel"></i> Excel
          </button>
          <button class="btn btn-danger" (click)="exportarPDF()">
            <i class="fas fa-file-pdf"></i> PDF
          </button>
          <button class="btn btn-primary" routerLink="/tareas/nueva">
            <i class="fas fa-plus"></i> Nueva Tarea
          </button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Responsable</th>
              <th>Proyecto</th>
              <th>Fechas</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let tarea of tareas">
              <td>{{ tarea.nombre }}</td>
              <td>{{ tarea.descripcion }}</td>
              <td>{{ tarea.responsable }}</td>
              <td>{{ tarea.proyecto }}</td>
              <td>
                <small class="text-muted">
                  Inicio: {{ tarea.fecha_inicio | date:'dd/MM/yyyy' }}<br>
                  Fin: {{ tarea.fecha_fin | date:'dd/MM/yyyy' }}
                </small>
              </td>
              <td>
                <span class="badge" [ngClass]="{
                  'bg-secondary': tarea.estado === 'NUEVA',
                  'bg-primary': tarea.estado === 'ASIGNADA',
                  'bg-info': tarea.estado === 'ACEPTADA',
                  'bg-warning': tarea.estado === 'RESUELTA',
                  'bg-success': tarea.estado === 'CERRADA'
                }">
                  {{ tarea.estado }}
                </span>
              </td>
              <td>
                <div class="btn-group">
                  <button class="btn btn-sm btn-info" [routerLink]="['/tareas', tarea.id]">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="btn btn-sm btn-danger" (click)="deleteTarea(tarea.id!)">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .badge {
      font-size: 0.8em;
      padding: 0.5em 0.8em;
    }
  `]
})
export class TareaListComponent implements OnInit {
  tareas: Tarea[] = [];

  constructor(
    private tareaService: TareaService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadTareas();
  }

  loadTareas(): void {
    this.tareaService.getTareas().subscribe({
      next: (data) => {
        this.tareas = data;
      },
      error: (error) => {
        this.notificationService.showNotification('Error al cargar las tareas', 'error');
        console.error('Error:', error);
      }
    });
  }

  deleteTarea(id: number): void {
    if (confirm('¿Está seguro de eliminar esta tarea?')) {
      this.tareaService.deleteTarea(id).subscribe({
        next: () => {
          this.notificationService.showNotification('Tarea eliminada correctamente', 'success');
          this.loadTareas();
        },
        error: (error) => {
          this.notificationService.showNotification('Error al eliminar la tarea', 'error');
          console.error('Error:', error);
        }
      });
    }
  }

  exportarPDF(): void {
    this.tareaService.exportarPDF().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tareas.pdf';
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        this.notificationService.showNotification('Error al exportar PDF', 'error');
        console.error('Error:', error);
      }
    });
  }

  exportarExcel(): void {
    this.tareaService.exportarExcel().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tareas.xlsx';
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        this.notificationService.showNotification('Error al exportar Excel', 'error');
        console.error('Error:', error);
      }
    });
  }
} 