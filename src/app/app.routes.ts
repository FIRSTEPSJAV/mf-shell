import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Contratista } from './layouts/dashboard/contratista/contratista';
import { Generic } from './layouts/dashboard/generic/generic';
import { Home } from './home/home';
import { Freelancer } from './layouts/dashboard/freelancer/freelancer';
import { AuthGuardFreelancer } from './auth/auth.guardfreelancer';
import { AuthGuardEmployer } from './auth/auth.guardemployer';
import { ValidationEmail } from './validation-email/validation-email';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    loadComponent: () => loadRemoteModule('mf_authentication', './Login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () => loadRemoteModule('mf_authentication', './Signup').then((m) => m.Signup),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      loadRemoteModule('mf_authentication', './ResetPassword').then((m) => m.ResetPassword),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      loadRemoteModule('mf_authentication', './ForgotPassword').then((m) => m.ForgotPassword),
  },
  {
    path: 'confirm-email',
    loadComponent: () =>
      loadRemoteModule('mf_authentication', './ConfirmEmail').then((m) => m.ConfirmEmail),
  },
  {
    path: '',
    component: MainLayout, // El layout
    children: [
      {
        path: 'auth/validate_email/:email',
        component: ValidationEmail,
      },
      {
        path: 'projects',
        loadComponent: () => loadRemoteModule('mf_projects', './Projects').then((m) => m.Projects),
      },
      {
        path: 'projects/:id',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './ProjectDetails').then((m) => m.ProjectDetails),
      },
      {
        path: 'freelancers',
        loadComponent: () =>
          loadRemoteModule('mf_freelancer', './Freelancers').then((m) => m.Freelancers),
      },
      {
        path: 'freelancers/:id',
        loadComponent: () =>
          loadRemoteModule('mf_freelancer', './FreelancerDetails').then((m) => m.FreelancerDetails),
      },
      {
        path: 'employers',
        loadComponent: () =>
          loadRemoteModule('mf_employer', './EmployersPage').then((m) => m.EmployersPage),
      },
      {
        path: 'employers/:id',
        loadComponent: () =>
          loadRemoteModule('mf_employer', './EmployerDetails').then((m) => m.EmployerDetails),
      },
    ],
  },
  {
    path: 'dashboard-contratista',
    component: Contratista, // El layout
    canActivate: [AuthGuardEmployer],
    children: [
      {
        path: 'create-project',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './CreateProject').then((m) => m.CreateProject),
      },
      {
        path: 'edit-project/:id',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './EditProject').then((m) => m.EditProject),
      },
      {
        path: 'manage-projects',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './ManageProjects').then((m) => m.ManageProjects),
      },
      {
        path: 'manage-applicants',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './Applicants').then((m) => m.Applicants),
      },
      {
        path: 'freelancers',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './Freelancers').then((m) => m.Freelancers),
      },
      {
        path: 'chat',
        loadComponent: () =>
          loadRemoteModule('mf_chat', './ChatContratista').then((m) => m.ChatContratista),
      },
      {
        path: 'chat-ia',
        loadComponent: () => loadRemoteModule('mf_employer', './ChatIa').then((m) => m.ChatIa),
      },
    ],
  },
  {
    path: 'dashboard-freelancer',
    component: Freelancer, // El layout
    canActivate: [AuthGuardFreelancer],
    children: [
      {
        path: 'create-project',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './CreateProject').then((m) => m.CreateProject),
      },
      {
        path: 'profile',
        loadComponent: () =>
          loadRemoteModule('mf_freelancer', './ProfileDashboard').then((m) => m.ProfileDashboard),
      },
      {
        path: 'my-applications',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './ProjectApplications').then(
            (m) => m.ProjectApplications
          ),
      },
      {
        path: 'projects-working',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './ProjectsFreelancer').then((m) => m.ProjectsFreelancer),
      },
      {
        path: 'employers',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './Employers').then((m) => m.Employers),
      },
      {
        path: 'chat',
        loadComponent: () =>
          loadRemoteModule('mf_chat', './ChatContratista').then((m) => m.ChatContratista),
      },
    ],
  },
];
