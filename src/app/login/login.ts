import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- Для простих форм (ngModel)
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], // <--- Імпортуємо модуль форм
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.loading = true;
    this.error = '';

    this.auth.login(this.username, this.password).subscribe({
      next: (user) => {
        this.loading = false;
        alert(`Вітаю! Ви зайшли як: ${user.role}`);
        // Тут пізніше зробимо перехід на інші сторінки
        // this.router.navigate(['/admin']); 
      },
      error: () => {
        this.loading = false;
        this.error = 'Невірний логін або пароль';
      }
    });
  }
}