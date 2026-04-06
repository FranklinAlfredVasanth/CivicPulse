import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FeedbackService }  from '../../../core/services/feedback.service';
import { GrievanceService } from '../../../core/services/grievance.service';
import { Grievance }        from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';

interface FeedbackState {
  grievanceId: number;
  grievanceNumber: string;
  title: string;
  resolvedAt: string;
  resolutionNote: string;
  rating: number;
  comment: string;
  submitted: boolean;
}

@Component({
  selector: 'app-feedback',standalone: true,
  imports: [
    CommonModule,MatProgressSpinnerModule,FormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {

  feedbackList: FeedbackState[] = [];
  loading   = true;
  submitting: Record<number, boolean> = {};

  constructor(
    private grievanceService: GrievanceService,
    private feedbackService:  FeedbackService,
    private snackBar: MatSnackBar,
    private router:   Router
  ) {}

  ngOnInit(): void {
    this.grievanceService.getMyGrievances().subscribe({
      next: (list) => {
        this.feedbackList = list
          .filter(g => g.status === 'RESOLVED' || g.status === 'CLOSED')
          .map(g => ({
            grievanceId:    g.id,
            grievanceNumber: g.grievanceNumber,
            title:          g.title,
            resolvedAt:     g.resolvedAt || '',
            resolutionNote: g.resolutionNote || '',
            rating:         0,
            comment:        '',
            submitted:      false
          }));
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  setRating(item: FeedbackState, star: number): void {
    if (!item.submitted) item.rating = star;
  }

  submitFeedback(item: FeedbackState): void {
    if (item.rating === 0) {
      this.snackBar.open('Please select a star rating before submitting.', 'Close', { duration: 3000 });
      return;
    }

    this.submitting[item.grievanceId] = true;

    this.feedbackService.submit({
      grievanceId: item.grievanceId,
      rating:      item.rating,
      comment:     item.comment,
      reopen:      false
    }).subscribe({
      next: () => {
        item.submitted = true;
        this.submitting[item.grievanceId] = false;
        this.snackBar.open('✅ Feedback submitted! Thank you.', 'Close', { duration: 3000 });
      },
      error: () => {
        this.submitting[item.grievanceId] = false;
        this.snackBar.open('Failed to submit feedback. Please try again.', 'Close', { duration: 3000 });
      }
    });
  }

  reopenIssue(item: FeedbackState): void {
    this.feedbackService.submit({
      grievanceId: item.grievanceId,
      rating:      item.rating || 1,
      comment:     item.comment,
      reopen:      true
    }).subscribe({
      next: () => {
        this.snackBar.open('Issue reopened. Admin has been notified.', 'Close', { duration: 3000 });
        this.router.navigate(['/citizen/my-complaints']);
      }
    });
  }

  stars = [1, 2, 3, 4, 5];
}