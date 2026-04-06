import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GrievanceService } from '../../../core/services/grievance.service';
import { FeedbackService }  from '../../../core/services/feedback.service';
import { AuthService }      from '../../../core/services/auth.service';
import { Grievance }        from '../../../models/grievance.model';
import { Feedback }         from '../../../models/feedback.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-citizen-dashboard',
  standalone: true,
  imports: [
    CommonModule,MatProgressSpinnerModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  userName     = '';
  loading      = true;
  grievances:  Grievance[] = [];
  pendingFeedback: Feedback[] = [];

  stats = { total: 0, pending: 0, inProgress: 0, resolved: 0 };

  recentGrievances: Grievance[] = [];

  constructor(
    private grievanceService: GrievanceService,
    private feedbackService:  FeedbackService,
    private authService:      AuthService,
    private router:           Router
  ) {}

  ngOnInit(): void {
    this.userName = this.authService.getName().split(' ')[0];
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.grievanceService.getMyGrievances().subscribe({
      next: (list) => {
        this.grievances = list;
        this.stats.total      = list.length;
        this.stats.pending    = list.filter(g => g.status === 'PENDING').length;
        this.stats.inProgress = list.filter(g => g.status === 'IN_PROGRESS' || g.status === 'ASSIGNED').length;
        this.stats.resolved   = list.filter(g => g.status === 'RESOLVED' || g.status === 'CLOSED').length;
        this.recentGrievances = list.slice(0, 5);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });

    this.feedbackService.getPendingFeedback().subscribe({
      next: (fb) => { this.pendingFeedback = fb; }
    });
  }

  goToSubmit():        void { this.router.navigate(['/citizen/submit']); }
  goToComplaints():    void { this.router.navigate(['/citizen/my-complaints']); }
  goToDetail(id: number): void { this.router.navigate(['/citizen/complaint', id]); }
  goToFeedback():      void { this.router.navigate(['/citizen/feedback']); }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING:     'chip-pending',
      ASSIGNED:    'chip-progress',
      IN_PROGRESS: 'chip-progress',
      RESOLVED:    'chip-resolved',
      CLOSED:      'chip-resolved',
      REOPENED:    'chip-pending'
    };
    return map[status] || 'chip-pending';
  }

  getGreeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }
}