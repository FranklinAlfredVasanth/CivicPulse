import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GrievanceService } from '../../../core/services/grievance.service';
import { Grievance } from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

interface TimelineEvent {
  icon: string; title: string; time: string; color: string;
}

@Component({
  selector: 'app-complaint-detail',
  standalone: true,
  imports: [
    CommonModule,MatProgressSpinnerModule],
  templateUrl: './complaint-detail.component.html',
  styleUrls: ['./complaint-detail.component.css']
})
export class ComplaintDetailComponent implements OnInit {

  grievance: Grievance | null = null;
  loading = true;

  steps = ['Filed','Verified','In Work','Resolved','Closed'];

  constructor(
    private route:            ActivatedRoute,
    private router:           Router,
    private grievanceService: GrievanceService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.grievanceService.getById(+id).subscribe({
        next: (g) => { this.grievance = g; this.loading = false; },
        error: () => { this.loading = false; this.router.navigate(['/citizen/my-complaints']); }
      });
    }
  }

  getCurrentStep(): number {
    const map: Record<string,number> = {
      PENDING:0, ASSIGNED:1, IN_PROGRESS:2, RESOLVED:3, CLOSED:4
    };
    return map[this.grievance?.status || 'PENDING'] ?? 0;
  }

  getStatusClass(status: string): string {
    const map: Record<string,string> = {
      PENDING:'chip-pending', ASSIGNED:'chip-progress',
      IN_PROGRESS:'chip-progress', RESOLVED:'chip-resolved', CLOSED:'chip-resolved'
    };
    return map[status] || 'chip-pending';
  }

  isResolved(): boolean {
    return this.grievance?.status === 'RESOLVED' || this.grievance?.status === 'CLOSED';
  }

  goToFeedback(): void { this.router.navigate(['/citizen/feedback']); }
  goBack():       void { this.router.navigate(['/citizen/my-complaints']); }
}