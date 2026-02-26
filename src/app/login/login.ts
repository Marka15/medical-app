import { Component, ChangeDetectorRef } from '@angular/core'; // ДОДАНО: імпорт ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
  
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private auth: AuthService, 
    private router: Router,
    private cdr: ChangeDetectorRef 
  ) {}

  onLogin() {
    this.loading = true;
    this.error = '';

    this.auth.login(this.username, this.password).subscribe({
      next: (user) => {
        this.loading = false;
       
        this.cdr.detectChanges();

        switch(user.role){
          case 'ADMIN':
            this.router.navigate(['/admin']);
            break;

          case 'DOCTOR':
            this.router.navigate(['/doctor']);
            break;

          case 'PATIENT':
            this.router.navigate(['/patient']);
            break;
          default:
            this.error = 'Роль користувача невідома';
            this.cdr.detectChanges();
          }
      },
      error: (err) => {
        console.error('Помилка:', err);
        this.loading = false;
        this.error = 'Невірний логін або пароль';
        this.cdr.detectChanges();
      }
    });
  }
}