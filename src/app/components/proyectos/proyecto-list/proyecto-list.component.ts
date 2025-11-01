import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProyectoService, Proyecto } from '../../../services/proyecto.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-proyecto-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="fas fa-project-diagram"></i> Proyectos</h2>
        <button class="btn btn-primary" routerLink="/proyectos/nuevo">
          <i class="fas fa-plus"></i> Nuevo Proyecto
        </button>
      </div>

      <div *ngIf="error" class="alert alert-danger" role="alert">
        <i class="fas fa-exclamation-circle"></i> {{ error }}
      </div>

      <div *ngIf="loading" class="text-center">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
      </div>

      <div *ngIf="!loading && !error" class="row">
        <div class="col-md-4 mb-4" *ngFor="let proyecto of proyectos">
          <div class="card h-100">
            <div class="card-body">
              <h5 class="card-title">{{ proyecto.nombre }}</h5>
              <p class="card-text">{{ proyecto.descripcion }}</p>
              <div class="mb-3">
                <strong>Objetivos:</strong>
                <p class="card-text">{{ proyecto.objetivos }}</p>
              </div>
              <div class="mb-3">
                <strong>Fechas:</strong>
                <p class="card-text">
                  <small class="text-muted">
                    Inicio: {{ proyecto.fecha_inicio | date:'dd/MM/yyyy' }}<br>
                    Fin: {{ proyecto.fecha_fin | date:'dd/MM/yyyy' }}
                  </small>
                </p>
              </div>
            </div>
            <div class="card-footer bg-transparent">
              <div class="btn-group w-100">
                <button class="btn btn-info" [routerLink]="['/proyectos', proyecto.id]">
                  <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-danger" (click)="deleteProyecto(proyecto.id!)">
                  <i class="fas fa-trash"></i> Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="proyectos.length === 0" class="col-12 text-center">
          <div class="alert alert-info" role="alert">
            <i class="fas fa-info-circle"></i> No hay proyectos disponibles
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      transition: transform 0.2s;
    }
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .card-footer {
      border-top: none;
    }
  `]
})
export class ProyectoListComponent implements OnInit {
  proyectos: Proyecto[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private proyectoService: ProyectoService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadProyectos();
  }

  loadProyectos(): void {
    this.loading = true;
    this.error = null;
    
    this.proyectoService.getProyectos().subscribe({
      next: (data) => {
        this.proyectos = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = error.message;
        this.loading = false;
        if (this.error) {
          this.notificationService.showNotification(this.error, 'error');
        }
      }
    });
  }

  deleteProyecto(id: number): void {
    if (confirm('¿Está seguro de eliminar este proyecto?')) {
      this.proyectoService.deleteProyecto(id).subscribe({
        next: () => {
          this.notificationService.showNotification('Proyecto eliminado correctamente', 'success');
          this.loadProyectos();
        },
        error: (error) => {
          this.notificationService.showNotification(error.message || 'Error al eliminar el proyecto', 'error');
        }
      });
    }
  }
} 