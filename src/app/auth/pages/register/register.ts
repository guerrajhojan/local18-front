import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  private fb = inject(FormBuilder);

  // Estado UI
  isLoading = signal(false);
  showPassword = signal(false);

  // Formulario
  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]]
  });

  // Getters (para el HTML)
  get name() {
    return this.registerForm.get('name');
  }

  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }

  // Toggle password
  togglePassword() {
    this.showPassword.update(v => !v);
  }

  // Submit
  onSubmit() {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    // Validación extra: contraseñas iguales
    const { password, confirmPassword } = this.registerForm.value;

    if (password !== confirmPassword) {
      this.confirmPassword?.setErrors({ mismatch: true });
      return;
    }

    this.isLoading.set(true);

    // Simulación (luego aquí conectas Django)
    setTimeout(() => {
      console.log('REGISTER DATA:', this.registerForm.value);
      this.isLoading.set(false);
    }, 1500);
  }
}