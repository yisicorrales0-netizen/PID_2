import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TareaService, Tarea } from '../../../services/tarea.service';
import { ProyectoService } from '../../../services/proyecto.service';
import { MiembroService } from '../../../services/miembro.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-tarea-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-md-8">
          <div class="card">
            <div class="card-body">
              <h2 class="text-center mb-4">
                <i class="fas fa-tasks"></i> {{ isEditMode ? 'Editar' : 'Nueva' }} Tarea
              </h2>

              <form [formGroup]="tareaForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label class="form-label">Nombre</label>
                  <input type="text" class="form-control" formControlName="nombre"
                         [ngClass]="{'is-invalid': tareaForm.get('nombre')?.invalid && tareaForm.get('nombre')?.touched}">
                  <div class="invalid-feedback" *ngIf="tareaForm.get('nombre')?.invalid && tareaForm.get('nombre')?.touched">
                    El nombre es requerido
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Descripción</label>
                  <textarea class="form-control" rows="3" formControlName="descripcion"
                            [ngClass]="{'is-invalid': tareaForm.get('descripcion')?.invalid && tareaForm.get('descripcion')?.touched}"></textarea>
                  <div class="invalid-feedback" *ngIf="tareaForm.get('descripcion')?.invalid && tareaForm.get('descripcion')?.touched">
                    La descripción es requerida
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Responsable</label>
                    <select class="form-select" formControlName="responsable"
                            [ngClass]="{'is-invalid': tareaForm.get('responsable')?.invalid && tareaForm.get('responsable')?.touched}">
                      <option value="">Seleccione un responsable...</option>
                      <option *ngFor="let miembro of miembros" [value]="miembro.id">
                        {{ miembro.nombres }} {{ miembro.apellidos }}
                      </option>
                    </select>
                    <div class="invalid-feedback" *ngIf="tareaForm.get('responsable')?.invalid && tareaForm.get('responsable')?.touched">
                      El responsable es requerido
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label class="form-label">Proyecto</label>
                    <select class="form-select" formControlName="proyecto"
                            [ngClass]="{'is-invalid': tareaForm.get('proyecto')?.invalid && tareaForm.get('proyecto')?.touched}">
                      <option value="">Seleccione un proyecto...</option>
                      <option *ngFor="let proyecto of proyectos" [value]="proyecto.id">
                        {{ proyecto.nombre }}
                      </option>
                    </select>
                    <div class="invalid-feedback" *ngIf="tareaForm.get('proyecto')?.invalid && tareaForm.get('proyecto')?.touched">
                      El proyecto es requerido
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Fecha de Inicio</label>
                    <input type="date" class="form-control" formControlName="fecha_inicio"
                           [ngClass]="{'is-invalid': tareaForm.get('fecha_inicio')?.invalid && tareaForm.get('fecha_inicio')?.touched}">
                    <div class="invalid-feedback" *ngIf="tareaForm.get('fecha_inicio')?.invalid && tareaForm.get('fecha_inicio')?.touched">
                      La fecha de inicio es requerida
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label class="form-label">Fecha de Fin</label>
                    <input type="date" class="form-control" formControlName="fecha_fin"
                           [ngClass]="{'is-invalid': tareaForm.get('fecha_fin')?.invalid && tareaForm.get('fecha_fin')?.touched}">
                    <div class="invalid-feedback" *ngIf="tareaForm.get('fecha_fin')?.invalid && tareaForm.get('fecha_fin')?.touched">
                      La fecha de fin es requerida
                    </div>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Estado</label>
                  <select class="form-select" formControlName="estado"
                          [ngClass]="{'is-invalid': tareaForm.get('estado')?.invalid && tareaForm.get('estado')?.touched}">
                    <option value="">Seleccione un estado...</option>
                    <option value="NUEVA">Nueva</option>
                    <option value="ASIGNADA">Asignada</option>
                    <option value="ACEPTADA">Aceptada</option>
                    <option value="RESUELTA">Resuelta</option>
                    <option value="CERRADA">Cerrada</option>
                  </select>
                  <div class="invalid-feedback" *ngIf="tareaForm.get('estado')?.invalid && tareaForm.get('estado')?.touched">
                    El estado es requerido
                  </div>
                </div>

                <div class="d-grid gap-2">
                  <button type="submit" class="btn btn-primary" [disabled]="tareaForm.invalid || loading">
                    <i class="fas fa-save"></i> {{ isEditMode ? 'Actualizar' : 'Guardar' }}
                  </button>
                  <button type="button" class="btn btn-secondary" routerLink="/tareas">
                    <i class="fas fa-times"></i> Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TareaFormComponent implements OnInit {
  tareaForm: FormGroup;
  isEditMode = false;
  loading = false;
  proyectos: any[] = [];
  miembros: any[] = [];

  constructor(
    private fb: FormBuilder,
    private tareaService: TareaService,
    private proyectoService: ProyectoService,
    private miembroService: MiembroService,
    private notificationService: NotificationService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.tareaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', Validators.required],
      responsable: [null, Validators.required],
      proyecto: [null, Validators.required],
      fecha_inicio: ['', Validators.required],
      fecha_fin: ['', Validators.required],
      estado: ['NUEVA', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProyectos();
    this.loadMiembros();
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.loadTarea(id);
    }
  }

  loadProyectos(): void {
    this.proyectoService.getProyectos().subscribe({
      next: (data) => {
        this.proyectos = data;
      },
      error: (error) => {
        this.notificationService.showNotification('Error al cargar los proyectos', 'error');
        console.error('Error:', error);
      }
    });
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

  loadTarea(id: number): void {
    this.loading = true;
    this.tareaService.getTarea(id).subscribe({
      next: (tarea) => {
        this.tareaForm.patchValue({
          nombre: tarea.nombre,
          descripcion: tarea.descripcion,
          responsable: tarea.responsable,
          proyecto: tarea.proyecto,
          fecha_inicio: tarea.fecha_inicio.split('T')[0],
          fecha_fin: tarea.fecha_fin.split('T')[0],
          estado: tarea.estado
        });
        this.loading = false;
      },
      error: (error) => {
        this.notificationService.showNotification('Error al cargar la tarea', 'error');
        console.error('Error:', error);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.tareaForm.valid) {
      this.loading = true;
      const formValue = this.tareaForm.value;
      
      // Asegurarnos de que los datos estén en el formato exacto que espera el backend
      const tareaData: Tarea = {
        nombre: formValue.nombre,
        descripcion: formValue.descripcion,
        responsable: Number(formValue.responsable),
        proyecto: Number(formValue.proyecto),
        fecha_inicio: formValue.fecha_inicio,
        fecha_fin: formValue.fecha_fin,
        estado: formValue.estado
      };

      console.log('Formulario válido:', this.tareaForm.valid);
      console.log('Valores del formulario:', formValue);
      console.log('Datos a enviar:', tareaData);

      const request = this.isEditMode
        ? this.tareaService.updateTarea(this.route.snapshot.params['id'], tareaData)
        : this.tareaService.createTarea(tareaData);

      request.subscribe({
        next: (response) => {
          console.log('Respuesta del servidor:', response);
          this.notificationService.showNotification(
            `Tarea ${this.isEditMode ? 'actualizada' : 'creada'} correctamente`,
            'success'
          );
          this.router.navigate(['/tareas']);
        },
        error: (error) => {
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

          this.notificationService.showNotification(
            `Error al ${this.isEditMode ? 'actualizar' : 'crear'} la tarea: ${errorMessage}`,
            'error'
          );
          this.loading = false;
        }
      });
    } else {
      this.tareaForm.markAllAsTouched();
      console.log('Formulario inválido:', this.tareaForm.errors);
      console.log('Errores por campo:', {
        nombre: this.tareaForm.get('nombre')?.errors,
        descripcion: this.tareaForm.get('descripcion')?.errors,
        responsable: this.tareaForm.get('responsable')?.errors,
        proyecto: this.tareaForm.get('proyecto')?.errors,
        fecha_inicio: this.tareaForm.get('fecha_inicio')?.errors,
        fecha_fin: this.tareaForm.get('fecha_fin')?.errors,
        estado: this.tareaForm.get('estado')?.errors
      });
      this.notificationService.showNotification('Por favor, complete todos los campos requeridos correctamente', 'warning');
    }
  }
} 