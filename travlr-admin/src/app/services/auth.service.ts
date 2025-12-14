import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>('/api/login', { email, password });
  }

  saveToken(token: string) {
    localStorage.setItem('travlr-token', token);
  }

  getToken() {
    return localStorage.getItem('travlr-token');
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
