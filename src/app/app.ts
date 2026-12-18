import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { PersonnageCard } from './components/personnage-card/personnage-card';
import { PersonnageList } from './components/personnage-list/personnage-list';
import { NavBar } from './components/nav-bar/nav-bar';
import { ToastModule } from 'primeng/toast';

@Component({
  imports: [RouterOutlet, ButtonModule, PersonnageCard, PersonnageList, NavBar,ToastModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  router = inject(Router)
}
