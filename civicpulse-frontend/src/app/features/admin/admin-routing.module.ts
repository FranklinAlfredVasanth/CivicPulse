import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent }    from './dashboard/dashboard.component';
import { ManageGrievancesComponent }  from './manage-grievances/manage-grievances.component';
import { AssignOfficerComponent }     from './assign-officer/assign-officer.component';
import { ManageOfficersComponent }    from './manage-officers/manage-officers.component';
import { AdminAnalyticsComponent }    from './analytics/analytics.component';

const routes: Routes = [
  { path: '',                  redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard',         component: AdminDashboardComponent },
  { path: 'manage-grievances', component: ManageGrievancesComponent },
  { path: 'assign/:id',        component: AssignOfficerComponent },
  { path: 'manage-officers',   component: ManageOfficersComponent },
  { path: 'analytics',         component: AdminAnalyticsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}