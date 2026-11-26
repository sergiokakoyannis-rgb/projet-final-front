import { Component, effect, signal } from '@angular/core';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ButtonDirective, RouterLink],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.css',
  templateUrl: './nav-bar.html',
})
export class NavBar {


constructor(){
  effect(() => {
    document.documentElement.classList.toggle('mode-sombre',this.isDark())
    localStorage.setItem(this.DARK_MODE,String(this.isDark()))
  })
}


 readonly DARK_MODE = 'darkMode'

 isDark = signal(localStorage.getItem(this.DARK_MODE) == 'true')
}
