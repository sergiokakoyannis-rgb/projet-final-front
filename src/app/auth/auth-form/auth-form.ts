import { value } from '@primeuix/themes/aura/knob';
import { Component, inject, signal } from '@angular/core';
import { Card } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../auth-service';
import { MessageService } from 'primeng/api';


@Component({
  imports: [Card, ButtonDirective, InputText, RouterLink,ReactiveFormsModule],
  selector: 'app-auth-form',
  styleUrl: './auth-form.css',
  templateUrl: './auth-form.html',
})
export class AuthForm {

  //!Injection
  authService = inject(AuthService)
  router = inject(Router)
  messageService = inject(MessageService)



  isRegister = signal(false)
  loginError = signal(false)



  form = new FormGroup({

    email : new FormControl('',{validators:Validators.required,nonNullable:true}),
    password : new FormControl('',{validators:Validators.required,nonNullable:true}),
    username : new FormControl({value:'',disabled:true},{validators:Validators.required,nonNullable:true})
  })




//? On a mit username en disabled et donc ici, c'est pour activé le formControl username en mode inscription et non en mode connexion
changeMode(){
this.isRegister.update(value => !value)

    if(this.isRegister()){
      this.form.controls.username.enable()              //!Active le formcontrol username
      this.form.controls.password.setValidators([
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/[A-Z]/),                    //!Au moins une majuscule
        Validators.pattern(/[a-z]/),                    //!Au moins une minuscule
        Validators.pattern(/[0-9]/),                    //!Au moins un chiffre
        Validators.pattern(/[^a-zA-Z0-9]/),             //!Au moins un caract. spécial
      ]);

    }
    else{
      this.form.controls.username.disable()            //!Désactive le formcontrol username
      this.form.controls.password.setValidators(
        Validators.required
      )
      
    }
  }



  
  submit(){
    this.loginError.set(false)
    this.form.markAllAsTouched();
    if(this.form.invalid)return;

    const valeurRecupérer = this.form.getRawValue();

    if(this.isRegister()){
      return this.authService.register(valeurRecupérer.email,valeurRecupérer.username,valeurRecupérer.password).subscribe(()=>{
        this.router.navigate(['/'])
      })
    }

    else{
      return this.authService.login(valeurRecupérer.email,valeurRecupérer.password).subscribe({
        next :() => {
          this.router.navigate(['/']);
          this.messageService.add({severity:'success',summary:'Connexion',detail:'La connexion a réussie'})

        },

        error:(err) => {
          if(err.status === 401){
            this.loginError.set(true)
          }
        }
        
    })
    }
 
  }
}
