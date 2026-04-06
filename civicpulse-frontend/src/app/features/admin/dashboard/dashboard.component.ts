import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService }      from '../../../core/services/admin.service';
import { AssignmentService } from '../../../core/services/assignment.service';
import { AuthService }       from '../../../core/services/auth.service';
import { OfficerLoadInfo }   from '../../../models/officer.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  imports : [MatProgressSpinnerModule,CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  adminName    = '';
  loading      = true;
  officerLoads: OfficerLoadInfo[] = [];

  stats = {
    total: 0, unassigned: 0,
    inProgress: 0, resolved: 0,
    autoAssignedToday: 0, slaBreachRisk: 0
  };

  recentGrievances: any[] = [];

  constructor(
    private adminService:      AdminService,
    private assignmentService: AssignmentService,
    private authService:       AuthService,
    private router:            Router
  ) {}

  ngOnInit(): void {
    this.adminName = this.authService.getName().split(' ')[0];
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;

    this.adminService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats          = data.stats;
        this.recentGrievances = data.recent || [];
        this.loading        = false;
      },
      error: () => { this.loading = false; }
    });

    this.assignmentService.getOfficerLoads().subscribe({
      next: (loads) => { this.officerLoads = loads; }
    });
  }

  autoAssignAll(): void {
    this.assignmentService.autoAssignAll().subscribe({
      next: (res) => {
        this.stats.unassigned = 0;
        this.stats.autoAssignedToday += res.assigned;
        this.loadDashboard();
      }
    });
  }

  getLoadColor(load: number): string {
    if (load >= 10) return '#dc2626';
    if (load <= 3)  return '#16a34a';
    return '#d97706';
  }

  getLoadLabel(load: number): string {
    if (load >= 10) return 'Overloaded';
    if (load <= 3)  return 'Available';
    return 'Moderate';
  }

  getLoadBarPct(load: number): number {
    return Math.min(100, (load / 15) * 100);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'chip-pending', ASSIGNED: 'chip-progress',
      IN_PROGRESS: 'chip-progress', RESOLVED: 'chip-resolved',
      CLOSED: 'chip-resolved'
    };
    return map[status] || 'chip-pending';
  }

  navigate(path: string): void { this.router.navigate([path]); }
}