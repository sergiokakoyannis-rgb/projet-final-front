import { Component, inject } from '@angular/core';
import { Card } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { RouterLink } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';

@Component({
  imports: [Card, ButtonDirective, InputText, RouterLink,ReactiveFormsModule],
  selector: 'app-auth-form',
  styleUrl: './auth-form.css',
  templateUrl: './auth-form.html',
})
export class AuthForm {

  //!Injection
  authService = inject(AuthService)


  form = new FormGroup({

    email : new FormControl('',{validators:Validators.required,nonNullable:true}),
    password : new FormControl('',{validators:Validators.required,nonNullable:true})
  })

  submit(){
    this.form.markAllAsTouched();
    if(this.form.invalid)return;

    const valeurRecupérer = this.form.getRawValue();
    

  }
  
}
