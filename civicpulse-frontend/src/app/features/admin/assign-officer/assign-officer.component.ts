import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// This component is a redirect helper —
// deep-linking to /admin/assign/:id opens the manage-grievances
// page with the modal pre-opened for that grievance.
@Component({
  selector: 'app-assign-officer',
  imports:[MatProgressSpinnerModule],
  template: `<div class="loading-wrap"><mat-spinner diameter="36"></mat-spinner></div>`,
  styles: [`.loading-wrap{display:flex;justify-content:center;align-items:center;min-height:100vh;}`]
})
export class AssignOfficerComponent implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    // Redirect to manage-grievances; the parent page handles the modal
    this.router.navigate(['/admin/manage-grievances'], {
      queryParams: { assignId: this.route.snapshot.paramMap.get('id') }
    });
  }
}