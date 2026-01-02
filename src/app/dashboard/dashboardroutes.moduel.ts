import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard.component";
import { OverviewComponent } from "./overview/overview.component";
import { StatusComponent } from "./status/status.component";
import { TasksComponent } from "./overview/tasks/tasks.component";
import { CommonModule } from "@angular/common";
import { CreateTaskComponent } from "./overview/create-task/create-task.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SharedModule } from "../shared.module";
import { canActivateChild } from "../route-guard";

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent ,
    children: [
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
      { path: 'overview', component: OverviewComponent }, 
      { path: 'status', component: StatusComponent }      
    ]
  }
];

@NgModule({
  declarations: [
    DashboardComponent,
    OverviewComponent,
    StatusComponent,
    TasksComponent,
    CreateTaskComponent
  ],
  imports: [RouterModule.forChild(routes),SharedModule],
  exports: []
})
export class DashboardRoutesModule {}
