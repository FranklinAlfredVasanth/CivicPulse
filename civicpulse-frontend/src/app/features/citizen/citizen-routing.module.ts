import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent }       from './dashboard/dashboard.component';
import { SubmitGrievanceComponent } from './submit-grievance/submit-grievance.component';
import { MyComplaintsComponent }    from './my-complaints/my-complaints.component';
import { ComplaintDetailComponent } from './complaint-detail/complaint-detail.component';
import { FeedbackComponent }        from './feedback/feedback.component';

const routes: Routes = [
  { path: '',           redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard',        component: DashboardComponent },
  { path: 'submit',           component: SubmitGrievanceComponent },
  { path: 'my-complaints',    component: MyComplaintsComponent },
  { path: 'complaint/:id',    component: ComplaintDetailComponent },
  { path: 'feedback',         component: FeedbackComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CitizenRoutingModule {}