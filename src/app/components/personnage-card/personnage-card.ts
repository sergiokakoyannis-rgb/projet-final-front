import { Evaluation } from './../../Models/Evaluation';
import { Personnage } from './../../Models/Personnage';
import { Component, effect, inject, input, signal, provideBrowserGlobalErrorListeners } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonDirective } from 'primeng/button';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth-service';
import { EvaluationService } from '../../Services/service-evaluation';

@Component({
  imports: [CardModule, ButtonDirective, RouterLink],
  selector: 'app-personnage-card',
  styleUrl: './personnage-card.css',
  templateUrl: './personnage-card.html',
})
export class PersonnageCard {

  //!INJECTION
  authService = inject(AuthService)
  evaluationService = inject(EvaluationService)
  router = inject(Router)


  likes = signal(0)
  dislikes = signal(0)


  personnage = input<Personnage>();


  //?Le const. est appelé automatiquement et leffect réagit au signal si il trouve un personnage alors il loadvote chaque perso.
  constructor(){
    effect(()=> {
      const personnage = this.personnage()

      if(personnage){
        this.LoadVotes(personnage.id)
      }
    })
  }



  LoadVotes(personnageId:number){
    this.evaluationService.GetVotes(personnageId).subscribe(response =>{
      this.likes.set(response.likes)
      this.dislikes.set(response.dislikes)
    })
  }





  UpVote(personnageId:number){
    if(!this.authService.currentUser())
    {
      this.router.navigate(["/auth-form"]) 
      return
    }
    
      const personnage = this.personnage()

      if(personnage)
      {
        this.evaluationService.UpVote(personnageId).subscribe(response => {
          this.likes.set(response.likes)
          this.dislikes.set(response.dislikes)
        })
      }
  }



  DownVote(personnageId:number){
    if(!this.authService.currentUser())
    {
      this.router.navigate(['/auth-form'])
      return
    }

    const personnage = this.personnage()
    if(personnage)
    {
      this.evaluationService.DownVote(personnageId).subscribe(response => {
        this.likes.set(response.likes)
        this.dislikes.set(response.dislikes)
      })
    }
  }

}
