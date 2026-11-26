import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Personnage } from '../Models/Personnage';

@Injectable({providedIn:'root'}) //Rend le service injectable dans toute l'appli//

export class PersonnageService {

    httpClient = inject(HttpClient)


    GetAll(){
        return this.httpClient.get<Personnage[]>('https://localhost:7204/api/Personnage')
    }
}
