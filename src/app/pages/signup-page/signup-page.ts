// signup-page.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth-service';

// Correct interface: each field is a FormControl
interface SignupForm {
  
username: FormControl<string | null>;
  email: FormControl<string | null>;

  name: FormControl<string | null>;
  gender: FormControl<string | null>;
  dob: FormControl<string | null>;
  locality: FormControl<string | null>;
  letThemKnow: FormControl<string | null>;
  hobbies: FormControl<string | null>;
  interests: FormControl<string | null>;
  goals: FormControl<string | null>;
  freeHoursFrom: FormControl<string | null>;
  freeHoursTo: FormControl<string | null>;
}

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.scss',
})
export class SignupPage {
  signupForm: FormGroup<SignupForm>;

  isLoading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group<SignupForm>({

      
  username : this.fb.control<string | null>('', Validators.required),
  email: this.fb.control<string | null>('', [Validators.required, Validators.email]),


      name: this.fb.control<string | null>('', {
        validators: [Validators.required, Validators.minLength(4), Validators.maxLength(50)],
        nonNullable: false
      }),
      gender: this.fb.control<string | null>('', Validators.required),
      dob: this.fb.control<string | null>('', Validators.required),
      locality: this.fb.control<string | null>('', [Validators.required, Validators.minLength(20)]),
      letThemKnow: this.fb.control<string | null>('', [Validators.required, Validators.minLength(25)]),
      hobbies: this.fb.control<string | null>(''),
      interests: this.fb.control<string | null>(''),
      goals: this.fb.control<string | null>(''),
      freeHoursFrom: this.fb.control<string | null>('', Validators.required),
      freeHoursTo: this.fb.control<string | null>('', Validators.required),
    });
  }

  onSubmit() {
    this.signupForm.markAllAsTouched();

    if (this.signupForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = null;
    this.successMessage = null;

    this.authService.createProfile(this.signupForm.value).subscribe({
      next: (response: { userId: number }) => {
        this.isLoading = false;
        this.successMessage = 'Profile created successfully! Redirecting to set password...';
        this.router.navigate(['/password'], {
          state: { userId: response.userId }
        });
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || err.message || 'Signup failed. Please try again.';
        console.error('Signup error:', err);
      }
    });
  }
  goToLogin() {
  this.router.navigate(['/login']);
}
}