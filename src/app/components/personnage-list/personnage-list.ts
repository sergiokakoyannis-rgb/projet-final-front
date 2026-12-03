import { Component, inject } from '@angular/core';
import { PersonnageService } from '../../Services/service-personnage';
import { toSignal } from '@angular/core/rxjs-interop';
import { PersonnageCard } from '../personnage-card/personnage-card';

@Component({
  imports: [PersonnageCard],
  selector: 'app-personnage-list',
  styleUrl: './personnage-list.css',
  templateUrl: './personnage-list.html',
})
export class PersonnageList {
  personnageService = inject(PersonnageService)

  //!GetAll  
  personnagesList = toSignal(this.personnageService.GetAll())
}
