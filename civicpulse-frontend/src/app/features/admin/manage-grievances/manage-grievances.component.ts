import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GrievanceService }  from '../../../core/services/grievance.service';
import { AssignmentService } from '../../../core/services/assignment.service';
import { Grievance, GrievanceFilterParams } from '../../../models/grievance.model';
import { OfficerLoadInfo }   from '../../../models/officer.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-manage-grievances',
  imports: [MatProgressSpinnerModule,CommonModule], 
  templateUrl: './manage-grievances.component.html',
  styleUrls: ['./manage-grievances.component.css']
})
export class ManageGrievancesComponent implements OnInit {

  grievances:         Grievance[]     = [];
  filteredGrievances: Grievance[]     = [];
  officerLoads:       OfficerLoadInfo[] = [];
  loading      = true;
  assigning    = false;

  // Filter state
  statusFilter   = 'ALL';
  deptFilter     = 'ALL';
  searchText     = '';

  // Assignment modal
  showModal        = false;
  modalGrievance:  Grievance | null      = null;
  eligibleOfficers: OfficerLoadInfo[]    = [];
  selectedOfficerId: number | null       = null;
  loadingEligible  = false;

  statusFilters = [
    { key:'ALL',        label:'All' },
    { key:'PENDING',    label:'Unassigned' },
    { key:'IN_PROGRESS',label:'In Progress' },
    { key:'SLA_BREACH', label:'SLA Breach Risk' },
    { key:'CRITICAL',   label:'Critical' }
  ];

  deptFilters = [
    { key:'ALL',        label:'All Departments' },
    { key:'WATER',      label:'🚰 Water' },
    { key:'LIGHT',      label:'💡 Street Light' },
    { key:'ROADS',      label:'🛣 Roads' },
    { key:'SANITATION', label:'🗑 Sanitation' },
    { key:'DRAINAGE',   label:'💧 Drainage' }
  ];

  constructor(
    private grievanceService:  GrievanceService,
    private assignmentService: AssignmentService,
    private snackBar: MatSnackBar,
    private router:   Router
  ) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.grievanceService.getAll().subscribe({
      next: (list) => {
        this.grievances = list;
        this.applyFilters();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });

    this.assignmentService.getOfficerLoads().subscribe({
      next: (loads) => { this.officerLoads = loads; }
    });
  }

  applyFilters(): void {
    this.filteredGrievances = this.grievances.filter(g => {
      const statusMatch =
        this.statusFilter === 'ALL'        ? true :
        this.statusFilter === 'PENDING'    ? (g.status === 'PENDING') :
        this.statusFilter === 'IN_PROGRESS'? (g.status === 'IN_PROGRESS' || g.status === 'ASSIGNED') :
        this.statusFilter === 'CRITICAL'   ? (g.priority === 'CRITICAL') :
        true;

      const deptMatch =
        this.deptFilter === 'ALL' ||
        (g.departmentName || '').toUpperCase().includes(this.deptFilter);

      const searchMatch =
        !this.searchText ||
        g.title.toLowerCase().includes(this.searchText) ||
        g.grievanceNumber.toLowerCase().includes(this.searchText);

      return statusMatch && deptMatch && searchMatch;
    });
  }

  setStatusFilter(key: string): void { this.statusFilter = key; this.applyFilters(); }
  setDeptFilter(key: string):   void { this.deptFilter   = key; this.applyFilters(); }
  onSearch(val: string):        void { this.searchText   = val.toLowerCase(); this.applyFilters(); }

  // ── Quick auto-assign one grievance ──
  quickAssign(g: Grievance): void {
    this.assigning = true;
    this.assignmentService.getEligibleOfficers(g.id).subscribe({
      next: (officers) => {
        if (!officers.length) {
          this.snackBar.open('No available officers for this department.', 'Close', { duration: 3000 });
          this.assigning = false;
          return;
        }
        const best = officers[0];
        this.assignmentService.assign({
          grievanceId: g.id,
          officerId:   best.officerId,
          assignmentReason: best.matchType === 'ZONE_MATCH' ? 'AUTO_ZONE' : 'AUTO_LOAD'
        }).subscribe({
          next: () => {
            this.assigning = false;
            this.snackBar.open(
              `⚡ Assigned to ${best.name} (Zone match: ${best.matchType === 'ZONE_MATCH' ? '✓' : 'fallback'})`,
              'Close', { duration: 3500 }
            );
            this.loadAll();
          },
          error: () => { this.assigning = false; }
        });
      },
      error: () => { this.assigning = false; }
    });
  }

  // ── Open override modal ──
  openAssignModal(g: Grievance): void {
    this.modalGrievance    = g;
    this.selectedOfficerId = null;
    this.showModal         = true;
    this.loadingEligible   = true;

    this.assignmentService.getEligibleOfficers(g.id).subscribe({
      next: (officers) => {
        this.eligibleOfficers  = officers;
        this.selectedOfficerId = officers[0]?.officerId || null;
        this.loadingEligible   = false;
      },
      error: () => { this.loadingEligible = false; }
    });
  }

  closeModal(): void {
    this.showModal      = false;
    this.modalGrievance = null;
    this.eligibleOfficers = [];
  }

  confirmAssignment(): void {
    if (!this.modalGrievance || !this.selectedOfficerId) return;

    this.assignmentService.assign({
      grievanceId:      this.modalGrievance.id,
      officerId:        this.selectedOfficerId,
      assignmentReason: 'MANUAL_OVERRIDE'
    }).subscribe({
      next: () => {
        const officer = this.eligibleOfficers.find(o => o.officerId === this.selectedOfficerId);
        this.snackBar.open(
          `✅ Assigned to ${officer?.name}. Email & SMS sent.`,
          'Close', { duration: 3500 }
        );
        this.closeModal();
        this.loadAll();
      },
      error: (err) => {
        this.snackBar.open(err.error?.message || 'Assignment failed.', 'Close', { duration: 3000 });
      }
    });
  }

  autoAssignAll(): void {
    this.assignmentService.autoAssignAll().subscribe({
      next: (res) => {
        this.snackBar.open(
          `✅ Engine assigned ${res.assigned} complaints — sorted by priority, balanced by zone & load.`,
          'Close', { duration: 4000 }
        );
        this.loadAll();
      }
    });
  }

  getRecommendedOfficer(): OfficerLoadInfo | null {
    return this.eligibleOfficers[0] || null;
  }

  getLoadColor(load: number): string {
    if (load >= 10) return '#dc2626';
    if (load <= 3)  return '#16a34a';
    return '#d97706';
  }

  getStatusClass(status: string): string {
    const map: Record<string,string> = {
      PENDING:'chip-pending', ASSIGNED:'chip-progress',
      IN_PROGRESS:'chip-progress', RESOLVED:'chip-resolved', CLOSED:'chip-resolved'
    };
    return map[status] || 'chip-pending';
  }

  getPriorityColor(p: string): string {
    return (p === 'CRITICAL' || p === 'HIGH') ? '#dc2626' : p === 'MEDIUM' ? '#d97706' : '#16a34a';
  }

  countStatus(key: string): number {
    if (key === 'ALL') return this.grievances.length;
    if (key === 'PENDING') return this.grievances.filter(g => g.status === 'PENDING').length;
    if (key === 'IN_PROGRESS') return this.grievances.filter(g => g.status === 'IN_PROGRESS' || g.status === 'ASSIGNED').length;
    if (key === 'CRITICAL') return this.grievances.filter(g => g.priority === 'CRITICAL').length;
    return 0;
  }
}