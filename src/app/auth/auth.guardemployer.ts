// src/app/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardEmployer implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    // Verificar si el token existe en el localStorage
    const token = localStorage.getItem('employerToken');
        const validated = localStorage.getItem('validated');

    
    if (token && token !== '' && validated) {
      // Token existe, permitir acceso
      return true;
    } else {
      // Token no existe, redirigir al login
      this.router.navigate(['/login']);
      return false;
    }
  }
}