import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../auth-service';

@Component({
  selector: 'app-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,           // ← required for formGroup & formControlName
  ],
  templateUrl: './password.html',
  styleUrl: './password.scss'
})
export class PasswordComponent {
  passwordForm: FormGroup;
  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.passwordForm = this.fb.group({
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatchValidator });
  }

  passwordsMatchValidator(form: FormGroup) {
    const pass = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  get password() { return this.passwordForm.get('password'); }
  get confirmPassword() { return this.passwordForm.get('confirmPassword'); }

  getPasswordError(): string {
    if (this.password?.errors?.['required']) return 'Password is required';
    if (this.password?.errors?.['minlength']) return 'At least 8 characters required';
    if (this.password?.errors?.['pattern']) {
      return 'Must include uppercase, lowercase, number & special character';
    }
    return '';
  }

  getConfirmError(): string {
    if (this.confirmPassword?.errors?.['required']) return 'Please confirm your password';
    if (this.passwordForm.errors?.['mismatch']) return 'Passwords do not match';
    return '';
  }

  onSubmit() {
    this.passwordForm.markAllAsTouched();

    if (this.passwordForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const userId = this.authService.getPendingUserId();

    if (!userId) {
      this.errorMessage = 'Session expired. Please start signup again.';
      this.isLoading = false;
      this.router.navigate(['/signup']);
      return;
    }

    const payload = {
      userId,
      password: this.password?.value
    };

    this.authService.setPassword(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Password created successfully! Redirecting to login...';
        setTimeout(() => {
          this.router.navigate(['/login']); // or '/dashboard' / home
        }, 2500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to create password. Please try again.';
        console.error('Set password error:', err);
      }
    });
  }
}