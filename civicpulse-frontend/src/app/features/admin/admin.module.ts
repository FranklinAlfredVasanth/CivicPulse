import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatTableModule }           from '@angular/material/table';
import { MatSelectModule }          from '@angular/material/select';
import { MatInputModule }           from '@angular/material/input';
import { MatButtonModule }          from '@angular/material/button';
import { MatIconModule }            from '@angular/material/icon';
import { MatSnackBarModule }        from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule }          from '@angular/material/dialog';
import { MatChipsModule }           from '@angular/material/chips';
import { MatTooltipModule }         from '@angular/material/tooltip';
import { MatCardModule }            from '@angular/material/card';
import { MatBadgeModule }           from '@angular/material/badge';

import { AdminRoutingModule }         from './admin-routing.module';
import { AdminDashboardComponent }    from './dashboard/dashboard.component';
import { ManageGrievancesComponent }  from './manage-grievances/manage-grievances.component';
import { AssignOfficerComponent }     from './assign-officer/assign-officer.component';
import { ManageOfficersComponent }    from './manage-officers/manage-officers.component';
import { AdminAnalyticsComponent }    from './analytics/analytics.component';

@NgModule({
  declarations:[],
  imports: [
    AdminDashboardComponent,
    ManageGrievancesComponent,
    AssignOfficerComponent,
    ManageOfficersComponent,
    AdminAnalyticsComponent],
    exports :[
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    AdminRoutingModule,
    MatTableModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatChipsModule,
    MatTooltipModule,
    MatCardModule,
    MatBadgeModule
  ]
})
export class AdminModule {}