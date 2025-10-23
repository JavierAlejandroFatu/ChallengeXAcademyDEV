import { Component, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserServices } from '../../core/services/user-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing-page',
  imports: [RouterLink, RouterLinkActive , ReactiveFormsModule, CommonModule],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss'
})
export class LandingPage {
  loginForm: FormGroup
  
  constructor(private fb: FormBuilder, private userServices: UserServices) {
    this.loginForm = this.fb.group({
      username: ['',Validators.required],
      password: ['',[Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(){
    if (this.loginForm.valid) {
      const {username, password} = this.loginForm.value;
      this.userServices.login(username, password).subscribe({
        next: (res) => {
          console.log('Login exitoso:', res);
          localStorage.setItem('authToken', res.token);
          alert('Inicio de sesión correcto');
          this.loginForm.reset();
        },
        error: (err) => {
          console.error('Error al iniciar sesión:', err);
          alert('Credenciales inválidas');
        }
      });
    }
  }
 }
