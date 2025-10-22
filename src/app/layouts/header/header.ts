import { Component, OnInit } from '@angular/core';
import { LucideAngularModule, Menu } from 'lucide-angular';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule, MobileMenu, CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  readonly Hamburger = Menu;
  isAuthenticated: boolean = false;
  userType: 'employer' | 'freelancer' | null = null;
  dashboardUrl: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.checkAuthentication();
  }

  checkAuthentication() {
    const employerToken = localStorage.getItem('employerToken');
    const freelancerToken = localStorage.getItem('freelancerToken');

    console.log(employerToken)

    if (employerToken) {
      this.isAuthenticated = true;
      this.userType = 'employer';
      this.dashboardUrl = '/dashboard-contratista/freelancers'; // Ajusta esta URL según tu routing
    } else if (freelancerToken) {
      this.isAuthenticated = true;
      this.userType = 'freelancer';
      this.dashboardUrl = '/dashboard-freelancer/my-applications'; // Ajusta esta URL según tu routing
    } else {
      this.isAuthenticated = false;
      this.userType = null;
      this.dashboardUrl = '';
    }
  }

  logout() {
    if (this.userType === 'employer') {
      localStorage.removeItem('employerToken');
    } else if (this.userType === 'freelancer') {
      localStorage.removeItem('freelancerToken');
    }
    
    this.isAuthenticated = false;
    this.userType = null;
    this.dashboardUrl = '';
    
    // Redirigir al home o login
    this.router.navigate(['/']);
  }
}