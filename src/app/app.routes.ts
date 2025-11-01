import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProyectoListComponent } from './components/proyectos/proyecto-list/proyecto-list.component';
import { ProyectoFormComponent } from './components/proyectos/proyecto-form/proyecto-form.component';
import { MiembroListComponent } from './components/miembros/miembro-list/miembro-list.component';
import { MiembroFormComponent } from './components/miembros/miembro-form/miembro-form.component';
import { TareaListComponent } from './components/tareas/tarea-list/tarea-list.component';
import { TareaFormComponent } from './components/tareas/tarea-form/tarea-form.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'proyectos', pathMatch: 'full' },
      { path: 'proyectos', component: ProyectoListComponent },
      { path: 'proyectos/nuevo', component: ProyectoFormComponent },
      { path: 'proyectos/:id', component: ProyectoFormComponent },
      { path: 'miembros', component: MiembroListComponent },
      { path: 'miembros/nuevo', component: MiembroFormComponent },
      { path: 'miembros/:id', component: MiembroFormComponent },
      { path: 'tareas', component: TareaListComponent },
      { path: 'tareas/nueva', component: TareaFormComponent },
      { path: 'tareas/:id', component: TareaFormComponent }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
