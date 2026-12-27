import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isAuth = signal<boolean>(Boolean(localStorage.getItem('token')));
  readonly isAuth = this._isAuth.asReadonly();

  private readonly router = inject(Router);

  login(email: string, password: string): boolean {
    localStorage.setItem('token', JSON.stringify({ email, password }));
    this._isAuth.set(true);
    return true;
  }

  logout(): void {
    localStorage.removeItem('token');
    this._isAuth.set(false);
    this.router.navigate(['/public/log-in']);
  }
}