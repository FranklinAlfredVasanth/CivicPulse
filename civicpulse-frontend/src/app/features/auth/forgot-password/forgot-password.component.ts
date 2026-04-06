import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {

  forgotForm!:  FormGroup;
  loading       = false;
  submitted     = false;
  errorMessage  = '';
  sentToEmail   = '';

  constructor(
    private fb:          FormBuilder,
    private authService: AuthService,
    private router:      Router
  ) {}

  ngOnInit(): void {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.forgotForm.invalid) { this.forgotForm.markAllAsTouched(); return; }
    this.loading = true;
    this.sentToEmail = this.forgotForm.value.email;
    this.authService.forgotPassword({ email: this.sentToEmail }).subscribe({
      next: () => { this.loading = false; this.submitted = true; },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Failed to send reset link.';
      }
    });
  }

  goToLogin(): void { this.router.navigate(['/auth/login']); }
}