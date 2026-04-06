import { Component, OnInit } from '@angular/core';
import { ReportService, AdminAnalytics } from '../../../core/services/report.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-admin-analytics',
  imports:[MatProgressSpinnerModule,MatTooltipModule],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css']
})
export class AdminAnalyticsComponent implements OnInit {

  analytics: AdminAnalytics | null = null;
  loading    = true;
  selectedMonth = 'March 2026';

  months = ['March 2026', 'February 2026', 'January 2026'];

  constructor(private reportService: ReportService) {}

  ngOnInit(): void { this.loadAnalytics(); }

  loadAnalytics(): void {
    this.loading = true;
    this.reportService.getAdminAnalytics(this.selectedMonth).subscribe({
      next: (data) => { this.analytics = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  onMonthChange(month: string): void {
    this.selectedMonth = month;
    this.loadAnalytics();
  }

  downloadReport(): void {
    this.reportService.downloadReport('admin', this.selectedMonth).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a   = document.createElement('a');
        a.href    = url;
        a.download = `CivicPulse_Admin_Report_${this.selectedMonth.replace(' ', '_')}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  }

  getSlaColor(pct: number): string {
    return pct >= 85 ? '#16a34a' : pct >= 65 ? '#d97706' : '#dc2626';
  }

  getBarWidth(val: number, max: number): number {
    return max > 0 ? Math.round((val / max) * 100) : 0;
  }

  getMaxCategory(): number {
    return Math.max(...(this.analytics?.byCategory.map(c => c.count) || [1]));
  }
}