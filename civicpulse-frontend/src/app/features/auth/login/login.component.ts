import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  selectedRole: UserRole = 'CITIZEN';
  loading      = false;
  showPassword = false;
  errorMessage = '';

  roles: { key: UserRole; label: string; icon: string }[] = [
    { key: 'CITIZEN', label: 'Citizen', icon: '🏘' },
    { key: 'ADMIN',   label: 'Admin',   icon: '🛡' },
    { key: 'OFFICER', label: 'Officer', icon: '🔧' }
  ];

  roleHints: Record<UserRole, string> = {
    CITIZEN: 'Sign in with your registered citizen account.',
    ADMIN:   'Admin accounts are provisioned by the system. Contact your municipality IT desk if you need access.',
    OFFICER: 'Officer accounts are created by the Admin. Ask your department Admin to add you.'
  };

  constructor(
    private fb:          FormBuilder,
    private authService: AuthService,
    private router:      Router,
    private snackBar:    MatSnackBar
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.redirectByRole(this.authService.getRole() as UserRole);
      return;
    }
    this.loginForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  selectRole(role: UserRole): void {
    this.selectedRole = role;
    this.errorMessage = '';
  }

  togglePassword(): void { this.showPassword = !this.showPassword; }

  onSubmit(): void {
    if (this.loginForm.invalid) { this.loginForm.markAllAsTouched(); return; }
    this.loading = true;
    this.errorMessage = '';
    this.authService.login({
      email:    this.loginForm.value.email,
      password: this.loginForm.value.password,
      role:     this.selectedRole
    }).subscribe({
      next: (res) => { this.loading = false; this.redirectByRole(res.role); },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Invalid credentials. Please try again.';
      }
    });
  }

  private redirectByRole(role: UserRole): void {
    const routes: Record<UserRole, string> = {
      CITIZEN: '/citizen/dashboard',
      ADMIN:   '/admin/dashboard',
      OFFICER: '/officer/dashboard'
    };
    this.router.navigate([routes[role]]);
  }

  goToRegister(): void { this.router.navigate(['/auth/register']); }
  goToForgot():   void { this.router.navigate(['/auth/forgot-password']); }
}