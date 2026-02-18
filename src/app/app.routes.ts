import { LayoutComponent } from './Layout/layout-component/layout-component';
import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login-component/login-component';
import { HomeComponent } from './Components/home-component/home-component';
import { DepartmentsComponent } from './Components/departments-component/departments';
import { DoctorsComponent } from './Components/doctors/doctors';
import { ContactComponent } from './Components/contact/contact';
import { RegisterForm } from './Components/register-form/register-form';
import { PatientDataComponent } from './Components/patient-data-component/patient-data-component';
import { AuthGuard } from './Guards/auth-guard';


export const routes: Routes = [

  // Default route
  { path: '', redirectTo: 'login', pathMatch: 'full' },


    // Login page (no layout)
  {
    path: 'login',
    component: LoginComponent
  },

  // Layout routes
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'departments', component: DepartmentsComponent },
      { path: 'doctors', component: DoctorsComponent },
      { path: 'contact', component: ContactComponent },
      { path: 'register', component: RegisterForm },
      { path: 'patients', component: PatientDataComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },

  // Optional wildcard
  { path: '**', redirectTo: 'login' }
];
