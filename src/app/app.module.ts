import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './features/home/home.component';
import { AddStudentComponent } from './features/students/pages/add-student/add-student.component';
import { StudentDetailsComponent } from './features/students/pages/student-details/student-details.component';
import { NavbarComponent } from './shared/components/navbar/navbar/navbar.component';
import { StudentTableComponent } from './features/students/components/student-table/student-table.component';
import { StudentsComponent } from './features/students/pages/students/students.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AddStudentComponent,
    StudentDetailsComponent,
    NavbarComponent,
    StudentTableComponent,
    StudentsComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
