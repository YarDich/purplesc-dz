import { inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _isAuth = signal<boolean>(Boolean(localStorage.getItem('token')));
  readonly isAuth = this._isAuth.asReadonly();

  login(email: string, _password: string): boolean {
    localStorage.setItem('token', JSON.stringify({ email }));
    this._isAuth.set(true);
    return true;
  }

  logout(): void {
    localStorage.removeItem('token');
    this._isAuth.set(false);
  }
}