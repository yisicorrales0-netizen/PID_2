import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ProyectoListComponent } from './components/proyectos/proyecto-list/proyecto-list.component';
import { ProyectoFormComponent } from './components/proyectos/proyecto-form/proyecto-form.component';
import { MiembroListComponent } from './components/miembros/miembro-list/miembro-list.component';
import { MiembroFormComponent } from './components/miembros/miembro-form/miembro-form.component';
import { TareaListComponent } from './components/tareas/tarea-list/tarea-list.component';
import { TareaFormComponent } from './components/tareas/tarea-form/tarea-form.component';
import { NavbarComponent } from './components/shared/navbar/navbar.component';
import { NotificationsComponent } from './components/shared/notifications/notifications.component';

import { routes } from './app.routes';
import { AuthInterceptor } from './interceptors/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    ProyectoFormComponent,
    MiembroFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    ProyectoListComponent,
    MiembroListComponent,
    TareaListComponent,
    TareaFormComponent,
    NavbarComponent,
    NotificationsComponent
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { } 