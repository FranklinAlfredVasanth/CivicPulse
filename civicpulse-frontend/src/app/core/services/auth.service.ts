import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import {
  AuthRequest, AuthResponse, RegisterRequest,
  OtpVerifyRequest, ForgotPasswordRequest, ResetPasswordRequest
} from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(this.loadUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  private loadUser(): AuthResponse | null {
    const token  = localStorage.getItem('cp_token');
    const role   = localStorage.getItem('cp_role');
    const name   = localStorage.getItem('cp_name');
    const email  = localStorage.getItem('cp_email');
    const userId = localStorage.getItem('cp_userId');
    if (token && role && name && email && userId) {
      return { token, role: role as any, name, email, userId: +userId };
    }
    return null;
  }

  login(request: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(res => this.saveSession(res))
    );
  }

  register(request: RegisterRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/register`, request);
  }

  verifyOtp(request: OtpVerifyRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/verify-otp`, request);
  }

  resendOtp(email: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/resend-otp`, { email });
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/forgot-password`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/reset-password`, request);
  }

  private saveSession(res: AuthResponse): void {
    localStorage.setItem('cp_token',  res.token);
    localStorage.setItem('cp_role',   res.role);
    localStorage.setItem('cp_name',   res.name);
    localStorage.setItem('cp_email',  res.email);
    localStorage.setItem('cp_userId', String(res.userId));
    this.currentUserSubject.next(res);
  }

  logout(): void {
    localStorage.clear();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean { return !!localStorage.getItem('cp_token'); }
  getRole():    string  { return localStorage.getItem('cp_role')   || ''; }
  getToken():   string  { return localStorage.getItem('cp_token')  || ''; }
  getUserId():  number  { return +(localStorage.getItem('cp_userId') || 0); }
  getName():    string  { return localStorage.getItem('cp_name')   || ''; }
}