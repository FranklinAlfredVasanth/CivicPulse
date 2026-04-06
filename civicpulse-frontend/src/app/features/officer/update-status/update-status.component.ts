import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GrievanceService }  from '../../../core/services/grievance.service';
import { FileUploadService } from '../../../core/services/file-upload.service';
import { Grievance, GrievanceStatus } from '../../../models/grievance.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import {MatProgressSpinnerModule } from '@angular/material/progress-spinner'; 
@Component({
  selector: 'app-update-status',
   standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule, ReactiveFormsModule ],
  templateUrl: './update-status.component.html',
  styleUrls: ['./update-status.component.css']
})
export class UpdateStatusComponent implements OnInit {

  grievance:   Grievance | null = null;
  loading      = true;
  submitting   = false;
  updateForm!: FormGroup;
  selectedFile:  File | null = null;
  photoPreview:  string      = '';
  photoSizeStr:  string      = '';

  steps = ['Filed', 'Verified', 'In Work', 'Resolved', 'Closed'];

  statusOptions: { value: GrievanceStatus; label: string; color: string }[] = [
    { value: 'IN_PROGRESS', label: '⚙ Mark In Progress', color: '#0f766e' },
    { value: 'RESOLVED',    label: '✅ Mark as Resolved', color: '#16a34a' }
  ];

  constructor(
    private fb:               FormBuilder,
    private route:            ActivatedRoute,
    private router:           Router,
    private grievanceService: GrievanceService,
    private fileUploadService: FileUploadService,
    private snackBar:         MatSnackBar
  ) {}

  ngOnInit(): void {
    this.updateForm = this.fb.group({
      status:         ['IN_PROGRESS', Validators.required],
      resolutionNote: ['', [Validators.required, Validators.minLength(10)]]
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.grievanceService.getById(+id).subscribe({
        next: (g) => { this.grievance = g; this.loading = false; },
        error: () => { this.loading = false; this.router.navigate(['/officer/assigned']); }
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    const validation = this.fileUploadService.validateImageFile(file);
    if (!validation.valid) {
      this.snackBar.open(validation.error!, 'Close', { duration: 3500 });
      return;
    }
    this.selectedFile = file;
    this.photoSizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    const reader = new FileReader();
    reader.onload = (e) => { this.photoPreview = e.target?.result as string; };
    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.selectedFile = null;
    this.photoPreview = '';
    this.photoSizeStr = '';
  }

  onSubmit(): void {
    if (this.updateForm.invalid) { this.updateForm.markAllAsTouched(); return; }
    if (!this.grievance) return;
    const status = this.updateForm.value.status as GrievanceStatus;
    if (status === 'RESOLVED' && !this.selectedFile) {
      this.snackBar.open('⚠ Please upload a work proof photo before marking as resolved.', 'Close', { duration: 4000 });
      return;
    }
    this.submitting = true;
    this.grievanceService.updateStatus({
      grievanceId:    this.grievance.id,
      status,
      resolutionNote: this.updateForm.value.resolutionNote
    }, this.selectedFile || undefined).subscribe({
      next: () => {
        this.submitting = false;
        this.snackBar.open(
          status === 'RESOLVED' ? '✅ Marked as Resolved. Citizen notified.' : '⚙ Status updated.',
          'Close', { duration: 4000 }
        );
        this.router.navigate(['/officer/assigned']);
      },
      error: (err) => {
        this.submitting = false;
        this.snackBar.open(err.error?.message || 'Update failed.', 'Close', { duration: 3500 });
      }
    });
  }

  escalate(): void {
    this.snackBar.open('Escalation sent to Admin.', 'Close', { duration: 4000 });
  }

  getCurrentStep(): number {
    const map: Record<string, number> = {
      PENDING: 0, ASSIGNED: 1, IN_PROGRESS: 2, RESOLVED: 3, CLOSED: 4
    };
    return map[this.grievance?.status || 'PENDING'] ?? 0;
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING: 'chip-pending', ASSIGNED: 'chip-progress',
      IN_PROGRESS: 'chip-progress', RESOLVED: 'chip-resolved', CLOSED: 'chip-resolved'
    };
    return map[status] || 'chip-pending';
  }

  goBack(): void { this.router.navigate(['/officer/assigned']); }
  get f() { return this.updateForm.controls; }
}