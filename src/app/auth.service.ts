import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, delay, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  
  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    // Зверни увагу: шлях просто 'users.json', бо файл лежить в public
    return this.http.get<any[]>('users.json').pipe(
      delay(1000), 
      map(users => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) return user;
        throw new Error('Невірний логін');
      }),
      tap(user => {
        localStorage.setItem('role', user.role);
      })
    );
  }
}