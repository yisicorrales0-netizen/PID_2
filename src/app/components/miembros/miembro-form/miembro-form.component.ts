import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService } from '../../../services/notification.service';
import { MiembroService, Miembro } from '../../../services/miembro.service';
import { ProyectoService } from '../../../services/proyecto.service';

@Component({
  selector: 'app-miembro-form',
  templateUrl: './miembro-form.component.html',
  styleUrls: ['./miembro-form.component.css'],
  standalone: false
})
export class MiembroFormComponent implements OnInit {
  miembroForm: FormGroup;
  isEditMode = false;
  miembroId: number | null = null;
  loading = false;
  proyectos: any[] = [];
  error: string = '';
  success: string = '';

  roles = [
    { value: 'ADMIN', label: 'Administrador' },
    { value: 'DEV', label: 'Desarrollador' },
    { value: 'QA', label: 'Tester' },
    { value: 'PM', label: 'Project Manager' }
  ];

  sexos = [
    { value: 'M', label: 'Masculino' },
    { value: 'F', label: 'Femenino' }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private miembroService: MiembroService,
    private proyectoService: ProyectoService
  ) {
    this.miembroForm = this.fb.group({
      nombres: ['', [Validators.required, Validators.minLength(3)]],
      apellidos: ['', [Validators.required, Validators.minLength(3)]],
      numero_identidad: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      numero_contacto: ['', Validators.required],
      sexo: ['M', Validators.required],
      rol: ['DEV', Validators.required],
      proyecto: [0, Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarProyectos();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.miembroId = +id;
      this.loadMiembro(this.miembroId);
    }
  }

  cargarProyectos(): void {
    this.proyectoService.getProyectos().subscribe({
      next: (data) => {
        this.proyectos = data;
      },
      error: (err) => {
        this.error = 'Error al cargar los proyectos';
        this.notificationService.showNotification(this.error, 'error');
      }
    });
  }

  loadMiembro(id: number): void {
    this.loading = true;
    this.error = '';
    this.success = '';

    this.miembroService.getMiembro(id).subscribe({
      next: (data) => {
        this.miembroForm.patchValue(data);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar el miembro';
        this.notificationService.showNotification(this.error, 'error');
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.miembroForm.valid) {
      this.loading = true;
      const miembroData = this.miembroForm.value;

      if (this.isEditMode && this.miembroId) {
        this.miembroService.updateMiembro(this.miembroId, miembroData).subscribe({
          next: () => {
            this.success = 'Miembro actualizado exitosamente';
            this.notificationService.showNotification(this.success, 'success');
            this.loading = false;
            setTimeout(() => {
              this.router.navigate(['/miembros']);
            }, 1500);
          },
          error: (err) => {
            this.error = 'Error al actualizar el miembro';
            this.notificationService.showNotification(this.error, 'error');
            this.loading = false;
          }
        });
      } else {
        this.miembroService.createMiembro(miembroData).subscribe({
          next: () => {
            this.success = 'Miembro creado exitosamente';
            this.notificationService.showNotification(this.success, 'success');
            this.loading = false;
            setTimeout(() => {
              this.router.navigate(['/miembros']);
            }, 1500);
          },
          error: (err) => {
            this.error = 'Error al crear el miembro';
            this.notificationService.showNotification(this.error, 'error');
            this.loading = false;
          }
        });
      }
    } else {
      this.miembroForm.markAllAsTouched();
      this.notificationService.showNotification('Por favor, complete todos los campos requeridos correctamente', 'warning');
    }
  }

  cancel(): void {
    this.router.navigate(['/miembros']);
  }
} 