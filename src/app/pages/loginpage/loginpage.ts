import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/AuthService';   // adjust path if needed

@Component({
  selector: 'app-loginpage',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './loginpage.html',
  styleUrls: ['./loginpage.scss']
})
export class Loginpage {   // ← better name with "Component" suffix (convention)

  loginForm: FormGroup;
  isLoading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get username() { return this.loginForm.get('username'); }
  get password() { return this.loginForm.get('password'); }

  onSubmit() {
    console.log('onSubmit() called'); // ← debug #1

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      console.log('Form invalid:', this.loginForm.errors);
      return;
    }

    console.log('Credentials being sent:', this.loginForm.value); // ← debug #2

    this.isLoading = true;
    this.successMessage = null;
    this.errorMessage = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        console.log('LOGIN SUCCESS RESPONSE:', res); // ← debug #3

        const token = res.token;
        if (!token) {
          console.warn('No token in response');
          this.errorMessage = 'Login succeeded but no token received';
          this.isLoading = false;
          return;
        }

        localStorage.setItem('token', token);
        this.successMessage = 'Login successful! Redirecting...';
        this.isLoading = false;

        setTimeout(() => {
          console.log('Navigating to /home');
          this.router.navigate(['/home']).then(success => {
            console.log('Navigation result:', success ? 'OK' : 'FAILED (guard/route issue?)');
          });
        }, 1200);
      },
      error: (err) => {
        console.error('LOGIN ERROR:', err);
        console.error('Status:', err.status);
        console.error('Error body:', err.error);
        this.isLoading = false;
        this.errorMessage = err.error?.message || err.error?.error || 'Invalid credentials or server error';
      },
      complete: () => console.log('Login request completed')
    });
  }
}