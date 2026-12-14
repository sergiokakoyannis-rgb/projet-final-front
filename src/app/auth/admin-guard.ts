import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService)
  const router = inject(Router)

  if(authService.currentUser()?.role === 'Admin'){
    return true;
  }

  else{
    return router.createUrlTree(['/'])
  }  
}

