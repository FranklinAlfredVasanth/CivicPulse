import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Angular Material
import { MatTableModule }           from '@angular/material/table';
import { MatChipsModule }           from '@angular/material/chips';
import { MatSelectModule }          from '@angular/material/select';
import { MatInputModule }           from '@angular/material/input';
import { MatButtonModule }          from '@angular/material/button';
import { MatIconModule }            from '@angular/material/icon';
import { MatSnackBarModule }        from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule }            from '@angular/material/card';
import { MatProgressBarModule }     from '@angular/material/progress-bar';
import { MatTooltipModule }         from '@angular/material/tooltip';

import { CitizenRoutingModule }      from './citizen-routing.module';
import { DashboardComponent }        from './dashboard/dashboard.component';
import { SubmitGrievanceComponent }  from './submit-grievance/submit-grievance.component';
import { MyComplaintsComponent }     from './my-complaints/my-complaints.component';
import { ComplaintDetailComponent }  from './complaint-detail/complaint-detail.component';
import { FeedbackComponent }         from './feedback/feedback.component';

@NgModule({
  declarations: [
  ],
  imports: [
    DashboardComponent,
    SubmitGrievanceComponent,
    MyComplaintsComponent,
    ComplaintDetailComponent,
    FeedbackComponent,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    CitizenRoutingModule,
    MatTableModule,
    MatChipsModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatProgressBarModule,
    MatTooltipModule
  ]
})
export class CitizenModule {}