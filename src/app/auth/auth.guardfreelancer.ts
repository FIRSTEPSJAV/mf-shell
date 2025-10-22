// src/app/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardFreelancer implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    // Verificar si el token existe en el localStorage
    const token = localStorage.getItem('freelancerToken');
    
    if (token && token !== '') {
      // Token existe, permitir acceso
      return true;
    } else {
      // Token no existe, redirigir al login
      this.router.navigate(['/login']);
      return false;
    }
  }
}