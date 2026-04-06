import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-otp',
  standalone: false,
  templateUrl: './verify-otp.component.html',
  styleUrls: ['./verify-otp.component.css']
})
export class VerifyOtpComponent implements OnInit, OnDestroy {

  email        = '';
  otp          = ['', '', '', '', '', ''];
  loading      = false;
  errorMessage = '';
  countdown    = 300;
  timerInterval: any;
  canResend    = false;

  constructor(private authService: AuthService, private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.email = nav?.extras?.state?.['email'] || '';
  }

  ngOnInit(): void {
    if (!this.email) { this.router.navigate(['/auth/register']); return; }
    this.startTimer();
  }

  ngOnDestroy(): void { clearInterval(this.timerInterval); }

  startTimer(): void {
    this.countdown = 300;
    this.canResend = false;
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        clearInterval(this.timerInterval);
        this.canResend = true;
      }
    }, 1000);
  }

  get formattedTime(): string {
    const m = Math.floor(this.countdown / 60).toString().padStart(2, '0');
    const s = (this.countdown % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');
    this.otp[index] = value.slice(-1);
    input.value = this.otp[index];
    if (this.otp[index] && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Backspace' && !this.otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  }

  get fullOtp(): string { return this.otp.join(''); }

  verify(): void {
    if (this.fullOtp.length < 6) {
      this.errorMessage = 'Please enter the complete 6-digit code.';
      return;
    }
    this.loading = true;
    this.authService.verifyOtp({ email: this.email, otp: this.fullOtp }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/auth/login'], { state: { registered: true } });
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Invalid or expired OTP.';
        this.otp = ['', '', '', '', '', ''];
        document.getElementById('otp-0')?.focus();
      }
    });
  }

  resend(): void {
    if (!this.canResend) return;
    this.authService.resendOtp(this.email).subscribe({
      next: () => {
        this.otp = ['', '', '', '', '', ''];
        this.errorMessage = '';
        this.startTimer();
      }
    });
  }

  goBack(): void { this.router.navigate(['/auth/register']); }
}