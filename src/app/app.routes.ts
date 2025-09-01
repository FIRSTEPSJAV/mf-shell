import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Contratista } from './layouts/dashboard/contratista/contratista';
import { Generic } from './layouts/dashboard/generic/generic';
import { Home } from './home/home';
import { Freelancer } from './layouts/dashboard/freelancer/freelancer';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: '',
    component: MainLayout, // El layout
    children: [
      {
        path: 'projects',
        loadComponent: () => loadRemoteModule('mf_projects', './Projects').then((m) => m.Projects),
      },
      {
        path: 'projects/:token',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './ProjectDetails').then((m) => m.ProjectDetails),
      },
    ],
  },
  {
    path: 'dashboard-contratista',
    component: Contratista, // El layout
    children: [
      {
        path: 'create-project',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './CreateProject').then((m) => m.CreateProject),
      },
      {
        path: 'edit-project/:token',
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
    ],
  },
  {
    path: 'dashboard-freelancer',
    component: Freelancer, // El layout
    children: [
      {
        path: 'create-project',
        loadComponent: () =>
          loadRemoteModule('mf_projects', './CreateProject').then((m) => m.CreateProject),
      },
    ],
  },
];
