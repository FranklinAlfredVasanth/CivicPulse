import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminService }  from '../../../core/services/admin.service';
import { Officer, OfficerRequest } from '../../../models/officer.model';
import { Department }    from '../../../models/department.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-officers',
  imports:[CommonModule, ReactiveFormsModule, MatProgressSpinnerModule],
  templateUrl: './manage-officers.component.html',
  styleUrls: ['./manage-officers.component.css']
})
export class ManageOfficersComponent implements OnInit {

  officers:    Officer[]    = [];
  departments: Department[] = [];
  loading      = true;
  showAddForm  = false;
  submitting   = false;
  addForm!:    FormGroup;

  constructor(
    private fb:           FormBuilder,
    private adminService: AdminService,
    private snackBar:     MatSnackBar
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadData();
  }

  buildForm(): void {
    this.addForm = this.fb.group({
      firstName:    ['', [Validators.required, Validators.minLength(2)]],
      lastName:     ['', Validators.required],
      email:        ['', [Validators.required, Validators.email]],
      phone:        ['', [Validators.required, Validators.pattern(/^\+?\d{10,13}$/)]],
      employeeId:   ['', Validators.required],
      departmentId: ['', Validators.required],
      assignedZones:['', Validators.required]   // comma-separated e.g. "1,3,5"
    });
  }

  loadData(): void {
    this.loading = true;
    this.adminService.getAllOfficers().subscribe({
      next: (list) => { this.officers = list; this.loading = false; },
      error: () => { this.loading = false; }
    });
    this.adminService.getAllDepartments().subscribe({
      next: (list) => { this.departments = list; }
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) this.addForm.reset();
  }

  onSubmit(): void {
    if (this.addForm.invalid) { this.addForm.markAllAsTouched(); return; }

    this.submitting = true;
    const v = this.addForm.value;

    const request: OfficerRequest = {
      firstName:    v.firstName,
      lastName:     v.lastName,
      email:        v.email,
      phone:        v.phone,
      employeeId:   v.employeeId,
      departmentId: +v.departmentId,
      assignedZones: v.assignedZones
        .split(',')
        .map((z: string) => parseInt(z.trim()))
        .filter((n: number) => !isNaN(n))
    };

    this.adminService.createOfficer(request).subscribe({
      next: (officer) => {
        this.officers.unshift(officer);
        this.submitting  = false;
        this.showAddForm = false;
        this.addForm.reset();
        this.snackBar.open(
          `✅ Officer account created. Invite email sent to ${v.email}.`,
          'Close', { duration: 4000 }
        );
      },
      error: (err) => {
        this.submitting = false;
        this.snackBar.open(err.error?.message || 'Failed to create officer.', 'Close', { duration: 3000 });
      }
    });
  }

  deactivate(officer: Officer): void {
    this.adminService.deactivateOfficer(officer.userId).subscribe({
      next: () => {
        officer.status = 'INACTIVE';
        this.snackBar.open(`Officer ${officer.name} deactivated.`, 'Close', { duration: 3000 });
      }
    });
  }

  getStatusClass(status: string): string {
    return status === 'ACTIVE' ? 'chip-resolved' :
           status === 'INACTIVE' ? 'chip-pending' : 'chip-progress';
  }

  getLoadColor(load: number): string {
    if (load >= 10) return '#dc2626';
    if (load <= 3)  return '#16a34a';
    return '#d97706';
  }

  get f() { return this.addForm.controls; }
}