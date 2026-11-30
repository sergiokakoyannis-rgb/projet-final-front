import { Personnage } from './../../Models/Personnage';
import { Component, input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CardModule, ButtonDirective, RouterLink],
  selector: 'app-personnage-card',
  styleUrl: './personnage-card.css',
  templateUrl: './personnage-card.html',
})
export class PersonnageCard {

  personnage = input<Personnage>();
}
