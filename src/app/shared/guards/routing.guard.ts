import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

export const authGuard: CanActivateFn = () => {
  if (inject(AuthService).isAuth()) {
    return true;
  }
  return inject(Router).createUrlTree(['/public/log-in']);
};

export const publicGuard: CanActivateFn = () => {
  if (inject(AuthService).isAuth()) {
    return inject(Router).createUrlTree(['/private/home']);
  }
  return true;
};