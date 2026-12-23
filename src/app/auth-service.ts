// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api'; // base URL

  constructor(private http: HttpClient, private router: Router) {}

  /**
   * Step 1: Create profile (signup without password)
   * Returns userId
   */
  createProfile(formData: any): Observable<{ userId: number }> {
    return this.http.post<{ userId: number }>(`${this.apiUrl}/profiles/signup`, formData).pipe(
      tap(response => {
        localStorage.setItem('pendingUserId', response.userId.toString());
      })
    );
  }

  /**
   * Step 2: Set password
   */
  setPassword(data: { userId: number; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/set-password`, data).pipe(
      tap(() => {
        localStorage.removeItem('pendingUserId');
      })
    );
  }

  getPendingUserId(): number | null {
    const id = localStorage.getItem('pendingUserId');
    return id ? Number(id) : null;
  }

  // Optional future methods...
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}