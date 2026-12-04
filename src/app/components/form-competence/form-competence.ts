import { FormControl, FormGroup, Validators,ReactiveFormsModule} from '@angular/forms';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { RouterLink } from '@angular/router';
import { InputText } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CompetenceService } from '../../Services/service-competence';
import { toSignal } from '@angular/core/rxjs-interop';
import { PersonnageService } from '../../Services/service-personnage';
import { value } from '@primeuix/themes/aura/knob';

@Component({
  imports: [ButtonModule, Card, RouterLink, InputText,SelectModule,ReactiveFormsModule],
  selector: 'app-form-competence',
  styleUrl: './form-competence.css',
  templateUrl: './form-competence.html',
})
export class FormCompetence {

//!INJECTION
personnageService = inject(PersonnageService)

//!Récupération de la liste
personnageList = toSignal(this.personnageService.GetAll())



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

  this.form.controls.nomHeros.setValue(null);
}
}

}



