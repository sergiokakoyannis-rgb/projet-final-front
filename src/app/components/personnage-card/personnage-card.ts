import { Personnage } from './../../Models/Personnage';
import { Component, inject, input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [CardModule, ButtonDirective, RouterLink],
  selector: 'app-personnage-card',
  styleUrl: './personnage-card.css',
  templateUrl: './personnage-card.html',
})
export class PersonnageCard {

  authService = inject(AuthService)

  personnage = input<Personnage>();
}
