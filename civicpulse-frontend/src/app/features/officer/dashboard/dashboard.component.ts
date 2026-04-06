import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GrievanceService } from '../../../core/services/grievance.service';
import { OfficerService }   from '../../../core/services/officer.service';
import { AuthService }      from '../../../core/services/auth.service';
import { Grievance }        from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-officer-dashboard',
   standalone: true,
  imports: [CommonModule,MatProgressSpinnerModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class OfficerDashboardComponent implements OnInit {

  officerName = '';
  loading     = true;
  assigned:   Grievance[] = [];
  urgent:     Grievance[] = [];
  stats = { assigned: 0, inProgress: 0, resolvedMonth: 0 };

  constructor(
    private grievanceService: GrievanceService,
    private officerService:   OfficerService,
    private authService:      AuthService,
    private router:           Router
  ) {}

  ngOnInit(): void {
    this.officerName = this.authService.getName().split(' ')[0];
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.grievanceService.getAssignedToMe().subscribe({
      next: (list) => {
        this.assigned            = list;
        this.stats.assigned      = list.filter(g => g.status !== 'RESOLVED').length;
        this.stats.inProgress    = list.filter(g => g.status === 'IN_PROGRESS').length;
        this.stats.resolvedMonth = list.filter(g => g.status === 'RESOLVED').length;
        this.urgent = list
          .filter(g => g.priority === 'CRITICAL' || g.priority === 'HIGH')
          .filter(g => g.status !== 'RESOLVED')
          .slice(0, 3);
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  goToUpdate(id: number): void { this.router.navigate(['/officer/update', id]); }
  goToAll():             void  { this.router.navigate(['/officer/assigned']); }
  goToPerformance():     void  { this.router.navigate(['/officer/my-performance']); }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING:     'chip-pending',
      ASSIGNED:    'chip-progress',
      IN_PROGRESS: 'chip-progress',
      RESOLVED:    'chip-resolved'
    };
    return map[status] || 'chip-pending';
  }

  getPriorityColor(p: string): string {
    return (p === 'CRITICAL' || p === 'HIGH') ? '#dc2626'
         : p === 'MEDIUM' ? '#d97706'
         : '#16a34a';
  }

  getGreeting(): string {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  }
}