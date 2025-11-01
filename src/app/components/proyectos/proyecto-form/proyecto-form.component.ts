import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProyectoService, Proyecto } from '../../../services/proyecto.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-proyecto-form',
  templateUrl: './proyecto-form.component.html',
  styleUrls: ['./proyecto-form.component.css'],
  standalone: false
})
export class ProyectoFormComponent implements OnInit {
  proyectoForm: FormGroup;
  isEditMode = false;
  loading = false;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private proyectoService: ProyectoService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {
    this.proyectoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      objetivos: ['', [Validators.required, Validators.minLength(10)]],
      fecha_inicio: ['', [Validators.required]],
      fecha_fin: ['', [Validators.required]]
    }, {
      validators: this.fechaFinValidator
    });
  }

  // Validador personalizado para asegurar que fecha_fin sea posterior a fecha_inicio
  fechaFinValidator(group: FormGroup) {
    const fechaInicio = group.get('fecha_inicio')?.value;
    const fechaFin = group.get('fecha_fin')?.value;

    if (fechaInicio && fechaFin) {
      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      if (fin < inicio) {
        return { fechaFinInvalida: true };
      }
    }
    return null;
  }

  get f() { return this.proyectoForm.controls; }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.cargarProyecto(id);
    }
  }

  cargarProyecto(id: number): void {
    this.loading = true;
    this.proyectoService.getProyecto(id).subscribe({
      next: (proyecto) => {
        // Formatear las fechas al formato YYYY-MM-DD para el input type="date"
        const proyectoFormateado = {
          ...proyecto,
          fecha_inicio: this.formatearFecha(proyecto.fecha_inicio),
          fecha_fin: this.formatearFecha(proyecto.fecha_fin)
        };
        
        this.proyectoForm.patchValue(proyectoFormateado);
        this.loading = false;
      },
      error: (error) => {
        this.notificationService.showNotification(error.message, 'error');
        this.router.navigate(['/proyectos']);
      }
    });
  }

  // Función auxiliar para formatear fechas
  private formatearFecha(fecha: string): string {
    if (!fecha) return '';
    const date = new Date(fecha);
    return date.toISOString().split('T')[0];
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.proyectoForm.invalid) {
      this.notificationService.showNotification('Por favor, complete todos los campos correctamente', 'warning');
      return;
    }

    this.loading = true;
    const proyecto = this.proyectoForm.value;

    // Asegurarse de que las fechas estén en el formato correcto
    proyecto.fecha_inicio = this.formatearFecha(proyecto.fecha_inicio);
    proyecto.fecha_fin = this.formatearFecha(proyecto.fecha_fin);

    if (this.isEditMode) {
      const id = this.route.snapshot.params['id'];
      this.proyectoService.updateProyecto(id, proyecto).subscribe({
        next: () => {
          this.notificationService.showNotification('Proyecto actualizado correctamente', 'success');
          this.router.navigate(['/proyectos']);
        },
        error: (error) => {
          this.notificationService.showNotification(error.message, 'error');
          this.loading = false;
        }
      });
    } else {
      this.proyectoService.createProyecto(proyecto).subscribe({
        next: () => {
          this.notificationService.showNotification('Proyecto creado correctamente', 'success');
          this.router.navigate(['/proyectos']);
        },
        error: (error) => {
          this.notificationService.showNotification(error.message, 'error');
          this.loading = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/proyectos']);
  }
} 