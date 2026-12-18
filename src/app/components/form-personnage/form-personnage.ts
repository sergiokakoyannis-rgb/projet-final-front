import { PersonnageList } from './../personnage-list/personnage-list';
import { Personnage } from './../../Models/Personnage';
import { PersonnageService } from './../../Services/service-personnage';
import { Component, effect, inject, input } from '@angular/core';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CompetenceService } from '../../Services/service-competence';
import { toSignal } from '@angular/core/rxjs-interop';
import { SelectModule } from 'primeng/select';
import { MessageService } from 'primeng/api';

@Component({
  imports: [Card, InputText, ButtonModule, ReactiveFormsModule, RouterLink, SelectModule],
  selector: 'app-form-personnage',
  styleUrl: './form-personnage.css',
  templateUrl: './form-personnage.html',
})
export class FormPersonnage {

  //!INJECTION
  personnageService = inject(PersonnageService)
  router = inject(Router)
  messageService = inject(MessageService)

  //*SiGNALS
  //!Pour le GetById
  personnageId = input<number>()                                          //Pour que le form puisse recevoir l'id du perso à modif.

 

 //* FORMULAIRE
  form = new FormGroup({

    nom: new FormControl('',{validators:[Validators.required,Validators.minLength(3)],nonNullable:true}),
    force: new FormControl(0,{validators:[Validators.required,Validators.min(0)],nonNullable:true}),
    pointDeVie: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    agilite: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    mana: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    histoire: new FormControl('',{validators:[Validators.required,Validators.minLength(10)],nonNullable:true}),
  });





//! Pour le GetById
  constructor(){
    effect(() => {
      const personnageId = this.personnageId()
      if(personnageId)
      {
       this.personnageService.GetById(personnageId).subscribe( personnage => {
        this.form.patchValue({
          nom:personnage.nom,
          force:personnage.force,
          pointDeVie:personnage.pointDeVie,
          agilite:personnage.agilite,
          mana:personnage.mana,
          histoire:personnage.histoire,
        
        })
       })
      }
    })
  }


  //!Update/create
  submit(){
    this.form.markAllAsTouched();
    if(this.form.invalid) return;

    const valeurRécupérer = this.form.getRawValue();
    const personnageId = this.personnageId();

    if(personnageId){

      this.personnageService.Update(personnageId,valeurRécupérer).subscribe(() =>{
        void this.router.navigate(['/personnage-list'])
        this.messageService.add({severity:'success',summary:'Modification',detail:'La modification a réussie avec succès'});
      })
    }
    else{
      this.personnageService.Create(valeurRécupérer).subscribe(() => {
       void this.router.navigate(['/personnage-list'])
       this.messageService.add({severity:'success',summary:'Création',detail:'Le personnage a été crée avec succès'});
      

    });
}
}

//!Delete
DeletePersonnage(){
  this.personnageService.Delete(this.personnageId()!).subscribe(()=>{
    void this.router.navigate(['/personnage-list'])
    this.messageService.add({severity:'success',summary:'Suppréssion',detail:'Le personnage a été supprimé avec succès'});
  })
}
 
}
 
