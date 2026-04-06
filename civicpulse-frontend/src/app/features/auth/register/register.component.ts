import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  loading       = false;
  showPassword  = false;
  showConfirm   = false;
  errorMessage  = '';
  pwdStrength   = 0;

  pwdStrengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  pwdStrengthColors = ['', '#dc2626', '#d97706', '#0f766e', '#16a34a'];
  countryCodes      = ['+91', '+1', '+44', '+61', '+971'];

  constructor(
    private fb:          FormBuilder,
    private authService: AuthService,
    private router:      Router
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      firstName:   ['', [Validators.required, Validators.minLength(2)]],
      lastName:    ['', Validators.required],
      email:       ['', [Validators.required, Validators.email]],
      countryCode: ['+91'],
      phone:       ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      address:     ['', [Validators.required, Validators.minLength(10)]],
      password:    ['', [Validators.required, Validators.minLength(8)]],
      confirmPwd:  ['', Validators.required],
      terms:       [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const pwd     = group.get('password')?.value;
    const confirm = group.get('confirmPwd')?.value;
    return pwd === confirm ? null : { passwordMismatch: true };
  }

  onPasswordInput(value: string): void {
    let score = 0;
    if (value.length >= 8)          score++;
    if (/[A-Z]/.test(value))        score++;
    if (/[0-9]/.test(value))        score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    this.pwdStrength = score;
  }

  togglePassword(): void { this.showPassword = !this.showPassword; }
  toggleConfirm():  void { this.showConfirm  = !this.showConfirm; }

  onSubmit(): void {
    if (this.registerForm.invalid) { this.registerForm.markAllAsTouched(); return; }
    this.loading = true;
    this.errorMessage = '';
    const v = this.registerForm.value;
    this.authService.register({
      firstName: v.firstName,
      lastName:  v.lastName,
      email:     v.email,
      phone:     `${v.countryCode}${v.phone}`,
      address:   v.address,
      password:  v.password
    }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/auth/verify-otp'], { state: { email: v.email } });
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
      }
    });
  }

  goToLogin(): void { this.router.navigate(['/auth/login']); }
  get f() { return this.registerForm.controls; }
}