import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal} from '@angular/core';
import { environment } from '../../environments/environment';
import { CurrentUser } from './auth-form/current-user.model';
import { catchError, of, switchMap, tap } from 'rxjs';
import { Token } from '@angular/compiler';

@Injectable({providedIn:'root'})
export class AuthService {

httpClient = inject(HttpClient)
baseUrl = environment.apiUrl + 'auth'


//!Signal qui va contenir les informations de notre interface.
currentUser = signal<CurrentUser | undefined>(undefined)



//!Récupère le JWT.
login(email:string,password:string){
    return this.httpClient.post<{Token:string}>(`${this.baseUrl}/login`,{email,password})
    .pipe(tap(response => localStorage.setItem('token',response.Token)),
    //!SwitchMap à le rôle de passerelle pour passer à loadCurrentUser une fois le jwt reçu
    switchMap(() => this.loadCurrentUser())
)
}

//!Récupère l'Id, le UserName et le rôle.
loadCurrentUser(){
    return this.httpClient.get<CurrentUser>(`${this.baseUrl}/me`)
    .pipe(tap(response => this.currentUser.set(response)),

    catchError(()=>{
        this.currentUser.set(undefined)
        return of(undefined)
    })
)
}


register(email:string,username:string,password:string){
    return this.httpClient.post<void>(`${this.baseUrl}/register`,{email,username,password})
    
}


//!Remove on supprime le jwt et le .set pour dire que l'utilisateur n'est plus connecté
logout(){
    localStorage.removeItem('token')
    this.currentUser.set(undefined)

}

}
