import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatTableModule }           from '@angular/material/table';
import { MatButtonModule }          from '@angular/material/button';
import { MatInputModule }           from '@angular/material/input';
import { MatSnackBarModule }        from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule }           from '@angular/material/chips';
import { MatIconModule }            from '@angular/material/icon';
import { MatTooltipModule }         from '@angular/material/tooltip';

import { OfficerRoutingModule }        from './officer-routing.module';
import { OfficerDashboardComponent }   from './dashboard/dashboard.component';
import { AssignedComplaintsComponent } from './assigned-complaints/assigned-complaints.component';
import { UpdateStatusComponent }       from './update-status/update-status.component';
import { MyPerformanceComponent }      from './my-performance/my-performance.component';

@NgModule({
  declarations: [
    
  ],
  imports: [
    OfficerDashboardComponent,
    AssignedComplaintsComponent,
    UpdateStatusComponent,
    MyPerformanceComponent,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    OfficerRoutingModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatIconModule,
    MatTooltipModule
  ]
})
export class OfficerModule {}