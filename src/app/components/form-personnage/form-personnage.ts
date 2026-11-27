import { PersonnageList } from './../personnage-list/personnage-list';
import { Personnage } from './../../Models/Personnage';
import { PersonnageService } from './../../Services/service-personnage';
import { Component, inject } from '@angular/core';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [Card, InputText, ButtonModule, ReactiveFormsModule, RouterLink],
  selector: 'app-form-personnage',
  styleUrl: './form-personnage.css',
  templateUrl: './form-personnage.html',
})
export class FormPersonnage {

  //! INJECTION
  personnageService = inject(PersonnageService)
  router =inject(Router)
 

 //! FORMULAIRE
  form = new FormGroup({

    nom: new FormControl('',{validators:[Validators.required,Validators.minLength(3)],nonNullable:true}),
    force: new FormControl(0,{validators:[Validators.required,Validators.min(0)],nonNullable:true}),
    pointDeVie: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    agilite: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    mana: new FormControl(0,{validators:Validators.required,nonNullable:true}),
    histoire: new FormControl('',{validators:[Validators.required,Validators.minLength(10)],nonNullable:true})
  });



  submit(){
    this.form.markAllAsTouched();
    if(this.form.invalid) return;

    
    const valeurRécupérer = this.form.getRawValue();

    this.personnageService.Create(valeurRécupérer).subscribe(() => 
    void this.router.navigate(['/personnage-list'])
    );
}
}
