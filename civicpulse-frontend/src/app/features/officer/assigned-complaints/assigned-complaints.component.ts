import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GrievanceService } from '../../../core/services/grievance.service';
import { Grievance } from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-assigned-complaints',
  standalone: true,
  imports: [CommonModule,MatProgressSpinnerModule],
  templateUrl: './assigned-complaints.component.html',
  styleUrls: ['./assigned-complaints.component.css']
})
export class AssignedComplaintsComponent implements OnInit {

  allGrievances:      Grievance[] = [];
  filteredGrievances: Grievance[] = [];
  loading      = true;
  activeFilter = 'ALL';
  searchText   = '';

  filters = [
    { key: 'ALL',         label: 'All' },
    { key: 'ASSIGNED',    label: 'New' },
    { key: 'IN_PROGRESS', label: 'In Progress' },
    { key: 'RESOLVED',    label: 'Resolved' }
  ];

  constructor(
    private grievanceService: GrievanceService,
    private router: Router
  ) {}

  ngOnInit(): void { this.loadData(); }

  loadData(): void {
    this.loading = true;
    this.grievanceService.getAssignedToMe().subscribe({
      next: (list) => {
        this.allGrievances = list;
        this.applyFilters();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  setFilter(key: string): void { this.activeFilter = key; this.applyFilters(); }

  onSearch(val: string): void { this.searchText = val.toLowerCase(); this.applyFilters(); }

  applyFilters(): void {
    this.filteredGrievances = this.allGrievances.filter(g => {
      const statusMatch = this.activeFilter === 'ALL' || g.status === this.activeFilter;
      const searchMatch = !this.searchText ||
        g.title.toLowerCase().includes(this.searchText) ||
        g.grievanceNumber.toLowerCase().includes(this.searchText);
      return statusMatch && searchMatch;
    });
  }

  goToUpdate(id: number): void { this.router.navigate(['/officer/update', id]); }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      ASSIGNED: 'chip-progress', IN_PROGRESS: 'chip-progress',
      RESOLVED: 'chip-resolved', PENDING: 'chip-pending'
    };
    return map[status] || 'chip-pending';
  }

  getPriorityColor(p: string): string {
    return (p === 'CRITICAL' || p === 'HIGH') ? '#dc2626' : p === 'MEDIUM' ? '#d97706' : '#16a34a';
  }

  getCount(key: string): number {
    if (key === 'ALL') return this.allGrievances.length;
    return this.allGrievances.filter(g => g.status === key).length;
  }

  isSlaRisk(g: Grievance): boolean {
    if (!g.slaDeadline) return false;
    const diff = new Date(g.slaDeadline).getTime() - Date.now();
    return diff > 0 && diff < 24 * 60 * 60 * 1000;
  }
}