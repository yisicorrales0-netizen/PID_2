import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="wrapper">
      <!-- Sidebar -->
      <nav id="sidebar" class="bg-dark text-white">
        <div class="sidebar-header">
          <h3>Gestor de Proyectos</h3>
        </div>

        <ul class="list-unstyled components">
          <li>
            <a routerLink="/proyectos" routerLinkActive="active">
              <i class="fas fa-project-diagram"></i> Proyectos
            </a>
          </li>
          <li>
            <a routerLink="/tareas" routerLinkActive="active">
              <i class="fas fa-tasks"></i> Tareas
            </a>
          </li>
          <li>
            <a routerLink="/miembros" routerLinkActive="active">
              <i class="fas fa-users"></i> Miembros
            </a>
          </li>
        </ul>
      </nav>

      <!-- Page Content -->
      <div id="content">
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
          <div class="container-fluid d-flex justify-content-between align-items-center">
            <button type="button" id="sidebarCollapse" class="btn btn-dark">
              <i class="fas fa-bars"></i>
            </button>
            <button class="btn btn-sm btn-outline-danger" (click)="logout()">
              <i class="fas fa-sign-out-alt"></i>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </nav>

        <div class="container-fluid">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wrapper {
      display: flex;
      width: 100%;
      height: 100vh;
    }

    #sidebar {
      min-width: 200px;
      max-width: 200px;
      height: 100vh;
      transition: all 0.3s;
      background: #343a40;
      overflow-y: auto;
    }

    #sidebar.active {
      margin-left: -200px;
    }

    #sidebar .sidebar-header {
      padding: 15px;
      background: #2c3136;
    }

    #sidebar .sidebar-header h3 {
      font-size: 1.1rem;
      margin: 0;
      color: #fff;
    }

    #sidebar ul.components {
      padding: 10px 0;
    }

    #sidebar ul li a {
      padding: 10px 15px;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      color: #fff;
      text-decoration: none;
      transition: background 0.2s;
    }

    #sidebar ul li a:hover {
      background: #495057;
    }

    #sidebar ul li a.active {
      background: #007bff;
    }

    #sidebar ul li a i {
      width: 20px;
      margin-right: 8px;
      font-size: 1rem;
    }

    #content {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #f8f9fa;
      height: 100vh;
      overflow-y: auto;
    }

    .navbar {
      padding: 10px 15px;
      background: #fff;
      border-bottom: 1px solid #dee2e6;
      flex-shrink: 0;
      margin-bottom: 0;
    }

    .container-fluid {
      padding: 15px;
      flex-grow: 1;
      overflow-y: auto;
    }

    .btn-dark {
      padding: 6px 12px;
      font-size: 0.9rem;
    }

    .btn-outline-danger {
      padding: 6px 12px;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 5px;
      transition: all 0.3s ease;
    }

    .btn-outline-danger:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(220, 53, 69, 0.2);
    }

    @media (max-width: 768px) {
      #sidebar {
        margin-left: -200px;
      }
      #sidebar.active {
        margin-left: 0;
      }
    }
  `]
})
export class DashboardComponent {
  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
} 