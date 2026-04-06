import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GrievanceService } from '../../../core/services/grievance.service';
import { FileUploadService, GeoTagResult } from '../../../core/services/file-upload.service';
import { AdminService }     from '../../../core/services/admin.service';
import { Category }         from '../../../models/category.model';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

type GeoState = 'idle' | 'verifying' | 'success' | 'failed';

@Component({
  selector: 'app-submit-grievance',standalone: true,
  imports: [
    CommonModule,ReactiveFormsModule,MatProgressSpinnerModule],
  templateUrl: './submit-grievance.component.html',
  styleUrls: ['./submit-grievance.component.css']
})
export class SubmitGrievanceComponent implements OnInit {

  submitForm!: FormGroup;
  categories: Category[] = [];
  loading    = false;
  submitting = false;

  // Photo + geo-tag state
  selectedFile:  File | null   = null;
  geoState:      GeoState      = 'idle';
  geoResult:     GeoTagResult  = { verified: false };
  photoPreview:  string        = '';
  photoSizeStr:  string        = '';

  priorities = [
    { value: 'LOW',      label: 'Normal' },
    { value: 'MEDIUM',   label: 'Medium' },
    { value: 'HIGH',     label: 'High' },
    { value: 'CRITICAL', label: 'Critical / Emergency' }
  ];

  constructor(
    private fb:              FormBuilder,
    private grievanceService: GrievanceService,
    private fileUploadService: FileUploadService,
    private adminService:    AdminService,
    private router:          Router,
    private snackBar:        MatSnackBar
  ) {}

  ngOnInit(): void {
    this.submitForm = this.fb.group({
      title:      ['', [Validators.required, Validators.minLength(5)]],
      categoryId: ['', Validators.required],
      priority:   ['LOW', Validators.required],
      description:['', [Validators.required, Validators.minLength(15)]],
      location:   ['', [Validators.required, Validators.minLength(10)]]
    });

    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.adminService.getAllDepartments().subscribe({
      next: () => { this.loading = false; },
      error: () => { this.loading = false; }
    });
    // In real app: call category endpoint
    // For now using static list aligned with backend
    this.categories = [
      { id:1, name:'Water Supply',          icon:'🚰', departmentId:1, departmentName:'Water',     slaDays:3 },
      { id:2, name:'Street Lighting',       icon:'💡', departmentId:2, departmentName:'Lighting',  slaDays:2 },
      { id:3, name:'Roads & Potholes',      icon:'🛣', departmentId:3, departmentName:'Roads',     slaDays:5 },
      { id:4, name:'Sanitation / Garbage',  icon:'🗑', departmentId:4, departmentName:'Sanitation',slaDays:2 },
      { id:5, name:'Drainage / Waterlogging',icon:'💧',departmentId:5, departmentName:'Drainage',  slaDays:3 },
      { id:6, name:'Parks & Public Spaces', icon:'🌳', departmentId:3, departmentName:'Roads',     slaDays:7 },
      { id:7, name:'Pest Control',          icon:'🐛', departmentId:4, departmentName:'Sanitation',slaDays:4 },
      { id:8, name:'Electricity',           icon:'🔌', departmentId:2, departmentName:'Lighting',  slaDays:2 }
    ];
    this.loading = false;
  }

  // ── Photo upload & geo-tag verification ──
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    const validation = this.fileUploadService.validateImageFile(file);
    if (!validation.valid) {
      this.snackBar.open(validation.error!, 'Close', { duration: 4000 });
      return;
    }

    this.selectedFile = file;
    this.photoSizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    this.geoState = 'verifying';

    // Preview
    const reader = new FileReader();
    reader.onload = (e) => { this.photoPreview = e.target?.result as string; };
    reader.readAsDataURL(file);

    // Extract EXIF geo-tag
    this.fileUploadService.extractGeoTag(file).then(result => {
      this.geoResult = result;
      this.geoState  = result.verified ? 'success' : 'failed';

      // Auto-fill location from GPS if address is empty
      if (result.verified && !this.submitForm.get('location')?.value) {
        this.submitForm.patchValue({
          location: `Near GPS location: ${result.latitude}, ${result.longitude}`
        });
      }
    });
  }

  resetPhoto(): void {
    this.selectedFile = null;
    this.geoState     = 'idle';
    this.geoResult    = { verified: false };
    this.photoPreview = '';
  }

  // ── Submit ──
  onSubmit(): void {
    if (this.submitForm.invalid) {
      this.submitForm.markAllAsTouched();
      return;
    }
    if (!this.selectedFile || !this.geoResult.verified) {
      this.snackBar.open(
        '⚠ Please upload a photo with GPS geo-tag before submitting.',
        'Close', { duration: 4000 }
      );
      return;
    }

    this.submitting = true;
    const v = this.submitForm.value;

    const category = this.categories.find(c => c.id === +v.categoryId);
    // Infer zone from GPS (simplified — real app would reverse-geocode)
    const zone = 4;

    this.grievanceService.submit({
      title:           v.title,
      description:     v.description,
      categoryId:      +v.categoryId,
      priority:        v.priority,
      location:        v.location,
      zone,
      latitude:        this.geoResult.latitude,
      longitude:       this.geoResult.longitude,
      geoTagVerified:  true
    }, this.selectedFile).subscribe({
      next: () => {
        this.submitting = false;
        this.snackBar.open(
          '✅ Complaint submitted! You will receive updates via email.',
          'Close', { duration: 4000 }
        );
        this.router.navigate(['/citizen/my-complaints']);
      },
      error: (err) => {
        this.submitting = false;
        this.snackBar.open(
          err.error?.message || 'Submission failed. Please try again.',
          'Close', { duration: 4000 }
        );
      }
    });
  }

  cancel(): void { this.router.navigate(['/citizen/dashboard']); }
  get f() { return this.submitForm.controls; }
}