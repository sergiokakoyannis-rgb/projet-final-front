import { Component, effect, inject, input, signal } from '@angular/core';
import { PersonnageService } from '../../Services/service-personnage';
import { Personnage } from '../../Models/Personnage';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { CompetenceService } from '../../Services/service-competence';
import { toSignal } from '@angular/core/rxjs-interop';
import { SelectModule } from 'primeng/select';
import { Competence } from '../../Models/Competence';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [ButtonDirective, RouterLink, SelectModule],
  selector: 'app-personnage-detail',
  styleUrl: './personnage-detail.css',
  templateUrl: './personnage-detail.html',
})
export class PersonnageDetail {

  //!INJECTIONS
  personnageId = input<number>() 
  personnageService = inject(PersonnageService)
  competenceService = inject(CompetenceService)
  authService = inject(AuthService)


  personnage = signal<Personnage | undefined>(undefined)
  competenceUniverselleSelectionnee = signal<Competence | null>(null);
  competenceSignatureSelectionnee = signal<Competence | null>(null);
  competenceUltimeSelectionnee = signal<Competence | null>(null);
  


 //! Pour le GetById
  constructor() {
    effect(() => {
      const personnageId= this.personnageId();
      if(personnageId){
        this.personnageService.GetById(personnageId).subscribe(
          personnage => {
          this.personnage.set(personnage);
        });
      }
    })
}



competenceList = toSignal(this.competenceService.GetAll())  //Pour récupérer la liste des compétences




//! Pour filtrer les compétences par catégorie
 getCompetenceUniverselle(){
    return this.competenceList()?.filter(competence => competence.categorie === 'CompetenceUniverselle')
  }

  getCompetenceSignature(){
    return this.competenceList()?.filter(competence => competence.categorie === 'CompetenceSignature' 
      && competence.nomHeros === this.personnage()?.nom
  )}

  getCompetenceUltime(){
    return this.competenceList()?.filter(competence => competence.categorie === 'CompetenceUltime'
      && competence.nomHeros === this.personnage()?.nom
    )
  }
}