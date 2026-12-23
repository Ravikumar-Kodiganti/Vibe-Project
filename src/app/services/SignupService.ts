import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignupService {

  private apiUrl = 'http://localhost:8080/api/auth/signup';

  constructor(private http: HttpClient) {}

  submitSignupForm(formData: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, formData);
  }

  getAllSignups(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getSignupById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}