import { Personnage } from './../../Models/Personnage';
import { Component, input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';

@Component({
  imports: [CardModule, ButtonDirective],
  selector: 'app-personnage-card',
  styleUrl: './personnage-card.css',
  templateUrl: './personnage-card.html',
})
export class PersonnageCard {

  personnage = input<Personnage>();
}
