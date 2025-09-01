import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { BriefcaseBusiness, ChartBarIcon, CircleDollarSign, Key, LayoutDashboard, LogOut, LucideAngularModule, NotebookText, User, Users } from 'lucide-angular';

@Component({
  selector: 'app-freelancer',
  imports: [RouterOutlet, LucideAngularModule, RouterModule],
  templateUrl: './freelancer.html',
  styleUrl: './freelancer.css',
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
}
