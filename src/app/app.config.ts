import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth/auth-interceptor';
import { AuthService } from './auth/auth-service';
import { MessageService } from 'primeng/api';





const promptPreset= definePreset(Aura, {
semantic:{
  primary:{
    50:'{sky.50}',
    100:'{sky.100}',
    200:'{sky.200}',
    300:'{sky.300}',
    400:'{sky.400}',
    500:'{sky.500}',
    600:'{sky.600}',
    700:'{sky.700}',
    800:'{sky.800}',
    900:'{sky.900}',
    950:'{sky.950}',
  },
}
});




export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes,withComponentInputBinding()),                       /*On met le with.... pour le GetById et communiquer avec l'input personnageId*/
    provideHttpClient(withInterceptors([authInterceptor])),                  /*Interceptor*/
    provideAppInitializer(()=> inject(AuthService).loadCurrentUser()),       /*permet d'exécuter une action au démarrage d'Angular, Ici de rapeller loadC..*/
    MessageService,

    providePrimeNG({
      license: 'eyJpZCI6IjI4MzNkZWE0LWRhMzgtNGUwYS1hOTJmLWQzOTQyNWY4YjM5NCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTUzNjA2NzAsImV4cCI6MTgyNjg5NjY3MH0.lBPd36O8Z6UM0M3iG37h_CRANMv4ZSDgj0vQFr1SdFRqc-NemrhMgAOOa_KHDahy2GjCswWdL6J-ZeC2nhlYDQ',
      theme:{preset: promptPreset}
    }),
  ]
};
