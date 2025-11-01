import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MiembroService, Miembro } from '../../../services/miembro.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-miembro-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h2><i class="fas fa-users"></i> Miembros del Equipo</h2>
        <button class="btn btn-primary" routerLink="/miembros/nuevo">
          <i class="fas fa-plus"></i> Nuevo Miembro
        </button>
      </div>

      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Nombre Completo</th>
              <th>Identidad</th>
              <th>Correo</th>
              <th>Contacto</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let miembro of miembros">
              <td>{{ miembro.nombres }} {{ miembro.apellidos }}</td>
              <td>{{ miembro.numero_identidad }}</td>
              <td>{{ miembro.correo }}</td>
              <td>{{ miembro.numero_contacto }}</td>
              <td>
                <span class="badge" [ngClass]="{
                  'bg-primary': miembro.rol === 'ADMIN',
                  'bg-success': miembro.rol === 'DEV',
                  'bg-warning': miembro.rol === 'QA',
                  'bg-info': miembro.rol === 'PM'
                }">
                  {{ miembro.rol }}
                </span>
              </td>
              <td>
                <div class="btn-group">
                  <button class="btn btn-sm btn-info" [routerLink]="['/miembros', miembro.id]">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="btn btn-sm btn-danger" (click)="deleteMiembro(miembro.id!)">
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
export class MiembroListComponent implements OnInit {
  miembros: Miembro[] = [];

  constructor(
    private miembroService: MiembroService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadMiembros();
  }

  loadMiembros(): void {
    this.miembroService.getMiembros().subscribe({
      next: (data) => {
        this.miembros = data;
      },
      error: (error) => {
        this.notificationService.showNotification('Error al cargar los miembros', 'error');
        console.error('Error:', error);
      }
    });
  }

  deleteMiembro(id: number): void {
    if (confirm('¿Está seguro de eliminar este miembro?')) {
      this.miembroService.deleteMiembro(id).subscribe({
        next: () => {
          this.notificationService.showNotification('Miembro eliminado correctamente', 'success');
          this.loadMiembros();
        },
        error: (error) => {
          this.notificationService.showNotification('Error al eliminar el miembro', 'error');
          console.error('Error:', error);
        }
      });
    }
  }
} 