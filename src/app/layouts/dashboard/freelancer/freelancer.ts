import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, Router, RouterOutlet } from '@angular/router';
import {
  BriefcaseBusiness,
  ChartBarIcon,
  CircleDollarSign,
  Key,
  LayoutDashboard,
  LogOut,
  LucideAngularModule,
  NotebookText,
  User,
  Users,
} from 'lucide-angular';

@Component({
  selector: 'app-freelancer',
  standalone: true,
  imports: [RouterOutlet, LucideAngularModule, RouterModule, CommonModule],
  templateUrl: './freelancer.html',
  styleUrls: ['./freelancer.css'], // <- corregido
})
export class Freelancer {
  readonly DashboardIcon = LayoutDashboard;
  readonly ProjectIcon = NotebookText;
  readonly ProfileIcon = User;
  readonly ApplicantsIcon = Users;
  readonly PasswordIcon = Key;
  readonly LogoutIcon = LogOut;
  readonly PlansIcon = CircleDollarSign;
  readonly ChatIcon = ChartBarIcon;
  readonly FreelancersIcon = BriefcaseBusiness;

  dashboardLinks: Array<{ name: string; icon: any; route: string }> = [];

  constructor(private router: Router) {
    // Inicializar aquí para poder usar `this` con seguridad
    this.dashboardLinks = [
      { name: 'Dashboard', icon: this.DashboardIcon, route: '/dashboard' },
      { name: 'Mis Postulados', icon: this.ApplicantsIcon, route: '/my-applications' },
      { name: 'Mis Proyectos', icon: this.ProjectIcon, route: '/projects-working' },
      { name: 'Mis Empleadores', icon: this.FreelancersIcon, route: '/employers' },
      { name: 'Perfil', icon: this.ProfileIcon, route: '/profile' },
      { name: 'Chat', icon: this.ChatIcon, route: '/chat' },
      // Para logout puedes dejar route vacío y manejar click
      { name: 'Cerrar Sesion', icon: this.LogoutIcon, route: '/cerrar' },
    ];
  }

  logout() {
    // ejemplo básico de logout
    localStorage.removeItem('freelancerToken');
    // redirige al login o home
    this.router.navigate(['/login']);
  }
}
