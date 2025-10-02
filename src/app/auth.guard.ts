import {ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot} from '@angular/router';
import {inject} from "@angular/core";
import {jwtDecode} from "jwt-decode";

function isTokenExpired(token: string): boolean {
  try {
    const payload = jwtDecode(token);
    if (!payload.exp) return true;
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  } catch {
    return true;
  }
}

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router);
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;

  if (!token || isTokenExpired(token)) {
    router.navigate(['/login']).then(_ => {
        console.log("Navigation to login successful");
    });
    return false;
  }

  return true;
};
