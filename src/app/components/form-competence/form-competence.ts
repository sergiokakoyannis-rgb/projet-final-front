import { Competence } from './../../Models/Competence';
import { CompetenceService } from './../../Services/service-competence';
import { FormControl, FormGroup, Validators,ReactiveFormsModule} from '@angular/forms';
import { Component, effect, inject, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { Router, RouterLink } from '@angular/router';
import { InputText } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { toSignal } from '@angular/core/rxjs-interop';
import { PersonnageService } from '../../Services/service-personnage';
import { value } from '@primeuix/themes/aura/knob';
import { MessageService } from 'primeng/api';

@Component({
  imports: [ButtonModule, Card, RouterLink, InputText,SelectModule,ReactiveFormsModule],
  selector: 'app-form-competence',
  styleUrl: './form-competence.css',
  templateUrl: './form-competence.html',
})
export class FormCompetence {

//!INJECTION
personnageService = inject(PersonnageService)
competenceService = inject(CompetenceService)
router = inject(Router)
messageService = inject(MessageService)

//!Récupération de la liste
personnageList = toSignal(this.personnageService.GetAll())

//!Pour le GetById
competenceId = input<number>();         //!Angular fait le lien avec la route portant le même nom grâce au withcomponentbinding mit de le config
personnageId = input<number>();



//!Tableau pour p-select categorie, label est ce que nous voyons car c'est attaché!
categories=[
  {label:'Competence Universelle', value:'CompetenceUniverselle'},
  {label:'Competence Signature', value:'CompetenceSignature'},
  {label:'Competence Ultime', value:'CompetenceUltime'}
]


form = new FormGroup({

  nom : new FormControl('',{validators:Validators.required,nonNullable:true}),
  description : new FormControl('',{validators:Validators.required,nonNullable:true}),
  niveauRequis : new FormControl(0,{validators:Validators.required,nonNullable:true}),
  categorie : new FormControl('',{validators:Validators.required,nonNullable:true}),
  nomHeros: new FormControl<string | null>(null)
})


//!METHODE POUR VIDER LE NOM SI ON CHOISI UNIVERSELLE
CategorieChange(){
  if(this.form.controls.categorie.value === 'CompetenceUniverselle'){

  this.form.controls.nomHeros.setValue(null);                             //!VIDE LE NOM DU HEROS
  this.form.controls.nomHeros.clearValidators();                          //!RETIRE LES VALIDATIONS
  }

  else if(this.form.controls.categorie.value ==='CompetenceSignature' || this.form.controls.categorie.value === 'CompetenceUltime' ){
    this.form.controls.nomHeros.setValidators(Validators.required);      //!AJOUTE LE REQUIRED
  }

  this.form.controls.nomHeros.updateValueAndValidity();                 //!DEMANDE A ANGULAR DE RECALCULER SI LE CHAMP EST VALIDE 
}




constructor(){
effect(() => {
  const competenceId = this.competenceId();
  if(competenceId){
    this.competenceService.GetById(competenceId).subscribe(competence => {
      this.form.patchValue({
        nom:competence.nom,
        description:competence.description,
        niveauRequis:competence.niveauRequis,
        categorie:competence.categorie,
        nomHeros:competence.nomHeros
      })
    })
  }
})
}


submit(){
  this.form.markAllAsTouched();
  if(this.form.invalid)return;
  const valeurDuForm = this.form.getRawValue();
  const competenceId = this.competenceId();


  //!UPDATE/CREATE
  if(competenceId){
    this.competenceService.Update(competenceId,valeurDuForm).subscribe(()=>{
      void this.router.navigate(['/personnage-detail', this.personnageId()])
      this.messageService.add({severity:'success',summary:'Modification',detail:'La compétence a été modifié avec succès'});
    })
  }
  else{
    this.competenceService.Create(valeurDuForm).subscribe(()=>{
    void this.router.navigate(['/personnage-detail', this.personnageId()])
    this.messageService.add({severity:'success',summary:'Création',detail:'La compétence a été crée avec succès'});
  })
  }
}


//!DELETE
Delete(){

  this.competenceService.Delete(this.competenceId()!).subscribe(()=>{
    void this.router.navigate(['/personnage-detail', this.personnageId()])
    this.messageService.add({severity:'success',summary:'Suppréssion',detail:'La compétence a été supprimée avec succès'});
  })
}
}










