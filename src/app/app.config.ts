import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // <--- Додали

import { LoginComponent } from './login/login';

// Простий маршрут: показуємо Login одразу
const routes: Routes = [
  { path: '', component: LoginComponent }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient() // <--- Підключили
  ]
};