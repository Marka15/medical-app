import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { DoctorDashboard } from './pages/doctor-dashboard/doctor-dashboard';
import { PatientDashboard } from './pages/patient-dashboard/patient-dashboard';

export const routes: Routes = [

{path: '' , redirectTo: 'login', pathMatch: 'full' },

{path: 'login', component: LoginComponent },

{path: 'admin', component: AdminDashboard},
{path: 'doctor', component: DoctorDashboard},
{path: 'patient', component: PatientDashboard},

{path: '**', redirectTo: 'login'}


];
