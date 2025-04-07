import {ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot} from '@angular/router';
import {inject} from "@angular/core";

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router);
  if (typeof localStorage !== 'undefined' && localStorage.getItem('token')) {
    return true;
  } else {
    router.navigate(['/login']).then(r => {});
    return false;
  }
};
