import { Personnage } from './../Models/Personnage';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({providedIn:'root'}) //Rend le service injectable dans toute l'appli//

export class PersonnageService {

    httpClient = inject(HttpClient)

    baseUrl = environment.apiUrl + 'Personnage'


    GetAll(){
        return this.httpClient.get<Personnage[]>(this.baseUrl)
    }

    GetById(PersonnageId:number){
        return this.httpClient.get<Personnage>(`${this.baseUrl}/${PersonnageId}`)
    }    

    Create(Personnage: {nom:string,force:number,pointDeVie:number,agilite:number,mana:number,histoire:string}){
            
        return this.httpClient.post<Personnage>(this.baseUrl,Personnage);
    }

    Update(PersonnageId:number, personnage:{nom:string,force:number,pointDeVie:number,agilite:number,mana:number,histoire:string,}){

        return this.httpClient.put<Personnage>(`${this.baseUrl}/${PersonnageId}`,personnage)
    }

    Delete(PersonnageId:number){
        return this.httpClient.delete<Personnage>(`${this.baseUrl}/${PersonnageId}`)
    }
}
