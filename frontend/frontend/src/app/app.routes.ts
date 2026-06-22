import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent), canActivate: [authGuard] },
  { path: 'tickets', loadComponent: () => import('./pages/tickets/list-tickets/list-tickets.component').then(m => m.ListTicketsComponent), canActivate: [authGuard] },
  { path: 'tickets/add', loadComponent: () => import('./pages/tickets/add-ticket/add-ticket.component').then(m => m.AddTicketComponent), canActivate: [authGuard] },
  { path: 'tickets/edit/:id', loadComponent: () => import('./pages/tickets/edit-ticket/edit-ticket.component').then(m => m.EditTicketComponent), canActivate: [authGuard] },
  { path: 'techniciens', loadComponent: () => import('./pages/techniciens/list-techniciens/list-techniciens.component').then(m => m.ListTechniciensComponent), canActivate: [authGuard] },
  { path: 'techniciens/add', loadComponent: () => import('./pages/techniciens/add-technicien/add-technicien.component').then(m => m.AddTechnicienComponent), canActivate: [authGuard] },
  { path: 'techniciens/edit/:id', loadComponent: () => import('./pages/techniciens/edit-technicien/edit-technicien.component').then(m => m.EditTechnicienComponent), canActivate: [authGuard] },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'techniciens/edit/:id', loadComponent: () => import('./pages/techniciens/edit-technicien/edit-technicien.component').then(m => m.EditTechnicienComponent), canActivate: [authGuard] },
  { path: 'employes', loadComponent: () => import('./pages/employes/liste-employes/liste-employes.component').then(m => m.ListeEmployesComponent), canActivate: [authGuard] },
  { path: 'employes/add', loadComponent: () => import('./pages/employes/add-employe/add-employe.component').then(m => m.AddEmployeComponent), canActivate: [authGuard] },
  { path: 'employes/edit/:id', loadComponent: () => import('./pages/employes/edit-employe/edit-employe.component').then(m => m.EditEmployeComponent), canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
