import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { MaterialModule } from './material/material.module';
import { AppComponent } from './app.component';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DashboardComponent } from './dashboard/dashboard.component';


// Import ng2-charts (for Angular 16)
import { NgChartsModule } from 'ng2-charts';
import { MatRippleModule } from "@angular/material/core";
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { ProjectsComponent } from './projects/projects.component';
import { TeamsComponent } from './teams/teams.component';

import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';



@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    ProjectsComponent,
    TeamsComponent,
    LoginComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
       FormsModule,
    MatFormFieldModule,
    HttpClientModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MaterialModule,
    CanvasJSAngularChartsModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    NgChartsModule // ✅ Chart module here
    ,
    MatRippleModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
