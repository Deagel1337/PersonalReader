import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from './services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = typeof localStorage !== 'undefined' ? auth.getToken() : null;

  if (!token || auth.isTokenExpired(token)) {
    router.navigate(['/login']).then(_ => {
        console.log("Navigation to login successful");
    });
    return false;
  }

  return true;
};
