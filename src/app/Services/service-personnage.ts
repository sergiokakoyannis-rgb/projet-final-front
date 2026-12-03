import { Personnage } from './../Models/Personnage';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({providedIn:'root'}) //Rend le service injectable dans toute l'appli//

export class PersonnageService {

    httpClient = inject(HttpClient)


    GetAll(){
        return this.httpClient.get<Personnage[]>('https://localhost:7204/api/Personnage')
    }

    GetById(PersonnageId:number){
        return this.httpClient.get<Personnage>(`https://localhost:7204/api/Personnage/${PersonnageId}`)
    }    

    Create(Personnage: {nom:string,force:number,pointDeVie:number,agilite:number,mana:number,histoire:string}){
            
        return this.httpClient.post<Personnage>('https://localhost:7204/api/Personnage',Personnage);
    }

    Update(PersonnageId:number, personnage:{nom:string,force:number,pointDeVie:number,agilite:number,mana:number,histoire:string,}){

        return this.httpClient.put<Personnage>(`https://localhost:7204/api/Personnage/${PersonnageId}`,personnage)
    }

    Delete(PersonnageId:number){
        return this.httpClient.delete<Personnage>(`https://localhost:7204/api/Personnage/${PersonnageId}`)
    }
}
