import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OfficerDashboardComponent }   from './dashboard/dashboard.component';
import { AssignedComplaintsComponent } from './assigned-complaints/assigned-complaints.component';
import { UpdateStatusComponent }       from './update-status/update-status.component';
import { MyPerformanceComponent }      from './my-performance/my-performance.component';

const routes: Routes = [
  { path: '',               redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard',      component: OfficerDashboardComponent },
  { path: 'assigned',       component: AssignedComplaintsComponent },
  { path: 'update/:id',     component: UpdateStatusComponent },
  { path: 'my-performance', component: MyPerformanceComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OfficerRoutingModule {}