import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import axios from 'axios';

@Component({
  selector: 'app-validation-email',
  imports: [CommonModule, RouterModule],
  templateUrl: './validation-email.html',
  styleUrl: './validation-email.css',
})
export class ValidationEmail implements OnInit {
  isLoading: boolean = true;
  isSuccess: boolean = false;
  errorMessage: string = '';
  email: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    const encodedEmail = this.route.snapshot.paramMap.get('email');
    if (encodedEmail) {
      this.email = decodeURIComponent(encodedEmail);
      console.log('Email recibido:', encodedEmail);
      console.log('Email decodificado:', this.email);
      this.validateEmail();
    } else {
      this.errorMessage = 'No se proporcionó email para validar';
      this.isLoading = false;
    }
  }

  async validateEmail() {
    try {
      this.isLoading = true;
      this.errorMessage = '';

      const apiUrl = `https://firstepscol.com/api/ms-auth/auth/validate_email/${encodeURIComponent(
        this.email
      )}`;

      console.log('URL de la petición:', apiUrl);

      const response = await axios.get(apiUrl, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      });

      console.log('Respuesta del servidor:', response.status);

      // Solo consideramos éxito si recibimos 200 OK
      if (response.status === 200) {
        this.isSuccess = true;
        console.log('Email validado exitosamente');
        localStorage.setItem('validated', 'true');
      } else {
        this.isSuccess = false;
        this.errorMessage = `Respuesta inesperada: ${response.status}`;
      }
    } catch (error: any) {
      console.error('Error completo:', error);

      if (error.response) {
        console.log('Detalles de la respuesta de error:', error.response);

        switch (error.response.status) {
          case 400:
            this.errorMessage = 'Solicitud inválida o token expirado';
            break;
          case 404:
            this.errorMessage = 'Email no encontrado';
            break;
          case 403:
            this.errorMessage = 'Acceso denegado o email ya validado';
            break;
          case 500:
            this.errorMessage = 'Error interno del servidor';
            break;
          default:
            this.errorMessage = `Error ${error.response.status}: ${
              error.response.data?.message || 'Error del servidor'
            }`;
        }
        this.isSuccess = false;
      } else if (error.request) {
        this.errorMessage = 'No se pudo conectar con el servidor. Verifica tu conexión.';
        this.isSuccess = false;
      } else {
        this.errorMessage = `Error: ${error.message}`;
        this.isSuccess = false;
      }
    } finally {
      this.isLoading = false;
    }
  }

  retryValidation() {
    this.validateEmail();
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
