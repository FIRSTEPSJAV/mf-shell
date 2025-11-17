import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import {
  Bot,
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
  selector: 'app-contratista',
  imports: [RouterOutlet, LucideAngularModule, RouterModule, CommonModule],
  templateUrl: './contratista.html',
  styleUrl: './contratista.css',
})
export class Contratista {
  readonly DashboardIcon = LayoutDashboard;
  readonly ProjectIcon = NotebookText;
  readonly ProfileIcon = Bot;
  readonly ApplicantsIcon = Users;
  readonly PasswordIcon = Key;
  readonly LogoutIcon = LogOut;
  readonly PlansIcon = CircleDollarSign;
  readonly ChatIcon = ChartBarIcon;
  readonly FreelancersIcon = BriefcaseBusiness;

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('employerToken');
    localStorage.removeItem('freelancerToken');

    // Redirigir al home o login
    this.router.navigate(['/login']);
  }
}
