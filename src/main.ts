// src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';           // ← for HttpClient
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';               // ← for reactive forms
import { provideZonelessChangeDetection } from '@angular/core';

import { routes } from './app/app.routes';                         // ← your route file
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),                                          // ← enables HttpClient everywhere
    importProvidersFrom(ReactiveFormsModule),                     // ← enables [formGroup], formControlName
  ]
}).catch(err => console.error(err));