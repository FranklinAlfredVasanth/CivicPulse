import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GrievanceService } from '../../../core/services/grievance.service';
import { Grievance, GrievanceStatus } from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-my-complaints',standalone: true,
  imports: [
    CommonModule,FormsModule,MatProgressSpinnerModule],
  templateUrl: './my-complaints.component.html',
  styleUrls: ['./my-complaints.component.css']
})
export class MyComplaintsComponent implements OnInit {

  allGrievances:      Grievance[] = [];
  filteredGrievances: Grievance[] = [];
  loading = true;

  activeFilter   = 'ALL';
  activeCat      = 'ALL';
  searchText     = '';

  filters = [
    { key: 'ALL',         label: 'All' },
    { key: 'PENDING',     label: 'Pending' },
    { key: 'IN_PROGRESS', label: 'In Progress' },
    { key: 'RESOLVED',    label: 'Resolved' }
  ];

  categories = ['ALL', 'Water', 'Street Light', 'Roads', 'Sanitation', 'Drainage'];

  displayedColumns = ['id','title','category','location','filed','status','action'];

  constructor(
    private grievanceService: GrievanceService,
    private router: Router
  ) {}

  ngOnInit(): void { this.loadGrievances(); }

  loadGrievances(): void {
    this.loading = true;
    this.grievanceService.getMyGrievances().subscribe({
      next: (list) => {
        this.allGrievances = list;
        this.applyFilters();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  setFilter(key: string): void {
    this.activeFilter = key;
    this.applyFilters();
  }

  setCategoryFilter(cat: string): void {
    this.activeCat = cat;
    this.applyFilters();
  }

  onSearch(val: string): void {
    this.searchText = val.toLowerCase();
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredGrievances = this.allGrievances.filter(g => {
      const statusMatch =
        this.activeFilter === 'ALL' ||
        g.status === this.activeFilter ||
        (this.activeFilter === 'IN_PROGRESS' && g.status === 'ASSIGNED');

      const catMatch =
        this.activeCat === 'ALL' ||
        g.category.toLowerCase().includes(this.activeCat.toLowerCase());

      const searchMatch =
        !this.searchText ||
        g.title.toLowerCase().includes(this.searchText) ||
        g.grievanceNumber.toLowerCase().includes(this.searchText);

      return statusMatch && catMatch && searchMatch;
    });
  }

  viewDetail(g: Grievance): void {
    this.router.navigate(['/citizen/complaint', g.id]);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'chip-pending', ASSIGNED: 'chip-progress',
      IN_PROGRESS: 'chip-progress', RESOLVED: 'chip-resolved',
      CLOSED: 'chip-resolved', REOPENED: 'chip-pending'
    };
    return map[status] || 'chip-pending';
  }

  isResolved(g: Grievance): boolean {
    return g.status === 'RESOLVED' || g.status === 'CLOSED';
  }

  goToSubmit(): void { this.router.navigate(['/citizen/submit']); }

  getCountFor(key: string): number {
    if (key === 'ALL') return this.allGrievances.length;
    return this.allGrievances.filter(g =>
      g.status === key || (key === 'IN_PROGRESS' && g.status === 'ASSIGNED')
    ).length;
  }
}