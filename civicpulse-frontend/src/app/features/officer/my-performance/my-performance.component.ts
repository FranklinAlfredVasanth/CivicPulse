import { Component, OnInit } from '@angular/core';
import { ReportService, OfficerAnalytics } from '../../../core/services/report.service';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import {MatProgressSpinnerModule } from '@angular/material/progress-spinner'; 

@Component({
  selector: 'app-my-performance',
   standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './my-performance.component.html',
  styleUrls: ['./my-performance.component.css']
})
export class MyPerformanceComponent implements OnInit {

  analytics: OfficerAnalytics | null = null;
  loading       = true;
  officerName   = '';
  selectedMonth = 'March 2026';
  months        = ['March 2026', 'February 2026', 'January 2026'];

  constructor(
    private reportService: ReportService,
    private authService:   AuthService
  ) {}

  ngOnInit(): void {
    this.officerName = this.authService.getName();
    this.loadAnalytics();
  }

  loadAnalytics(): void {
    this.loading = true;
    this.reportService.getOfficerAnalytics(this.selectedMonth).subscribe({
      next: (data) => { this.analytics = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onMonthChange(month: string): void {
    this.selectedMonth = month;
    this.loadAnalytics();
  }

  downloadReport(): void {
    this.reportService.downloadReport('officer', this.selectedMonth).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a   = document.createElement('a');
        a.href    = url;
        a.download = `MyPerformance_${this.selectedMonth.replace(' ', '_')}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  }

  getSlaColor(pct: number): string {
    return pct >= 85 ? '#16a34a' : pct >= 65 ? '#d97706' : '#dc2626';
  }

  getBarWidth(val: number, total: number): number {
    return total > 0 ? Math.round((val / total) * 100) : 0;
  }

  getMaxTrend(): number {
    return Math.max(...(this.analytics?.monthlyTrend.map(t => t.count) || [1]));
  }

  getRatingStars(rating: number): string {
    return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));
  }
}