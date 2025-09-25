import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// ✅ Import components
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProjectsComponent } from './projects/projects.component';
import { TeamsComponent } from './teams/teams.component';

import { LoginComponent } from './login/login.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },   // ✅ Login route
  { path: 'dashboard', component: DashboardComponent },
  { path: 'projects', component: ProjectsComponent },
  { path: 'teams', component: TeamsComponent },


  // ✅ Default redirect to login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // ✅ Wildcard (404 handling)
  { path: '**', redirectTo: 'login' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
