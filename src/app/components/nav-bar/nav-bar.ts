import { Component, effect, inject, signal } from '@angular/core';
import { ButtonDirective, ButtonIcon } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth-service';
import { AuthForm } from '../../auth/auth-form/auth-form';
import { MessageService } from 'primeng/api';

@Component({
  imports: [ButtonDirective, RouterLink, ButtonIcon],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.css',
  templateUrl: './nav-bar.html',
})
export class NavBar {

//!INJECTION
authService = inject(AuthService)
messageService = inject(MessageService)


constructor(){
  effect(() => {
    document.documentElement.classList.toggle('mode-sombre',this.isDark())
    localStorage.setItem(this.DARK_MODE,String(this.isDark()))
  })
}

 readonly DARK_MODE = 'darkMode'

 isDark = signal(localStorage.getItem(this.DARK_MODE) == 'true')






 
 logout(){
    if(this.authService.currentUser()){
      this.authService.logout()
      this.messageService.add({severity:'success',summary:'Déconnexion',detail:'La déconnexion a réussie'})
    }
  }
}
