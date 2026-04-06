import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const role = localStorage.getItem('cp_role');
    const allowedRoles: string[] = route.data['roles'] || [];

    if (!role || !allowedRoles.includes(role)) {
      // Redirect to their own dashboard instead of login
      if (role === 'CITIZEN')  this.router.navigate(['/citizen/dashboard']);
      else if (role === 'ADMIN') this.router.navigate(['/admin/dashboard']);
      else if (role === 'OFFICER') this.router.navigate(['/officer/dashboard']);
      else this.router.navigate(['/auth/login']);
      return false;
    }
    return true;
  }
}