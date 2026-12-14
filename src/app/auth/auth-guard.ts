import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {


  //!INJECTION
  const authService = inject(AuthService)
  const router = inject(Router)



  if(authService.currentUser()){
    return true;
  }
  else{
    return router.createUrlTree(['auth-form'])
  }


};
