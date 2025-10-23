import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserServices } from '../../core/services/user-services';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss'
})
export class SignUp {
  signUpForm: FormGroup;

  constructor(private fb: FormBuilder, private userServices: UserServices) {
    this.signUpForm = this.fb.group({
      username: ['',Validators.required],
      password: ['',[Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.signUpForm.valid) {
      const { username, password } = this.signUpForm.value;
      this.userServices.signUp(username, password).subscribe({
        next: (res) => {
          console.log('Usuario creado:', res);
          alert('Usuario registrado correctamente');
          this.signUpForm.reset();
        },
        error: (err) => {
          console.error('Error al registrarse:', err);
          alert('Error al crear usuario');
        }
      });
    }
  }
}
