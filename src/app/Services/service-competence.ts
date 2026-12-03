import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Competence } from '../Models/Competence';

@Injectable({providedIn:'root'})

export class CompetenceService {

httpClient = inject(HttpClient)


GetAll(){
    return this.httpClient.get<Competence[]>('https://localhost:7204/api/Competence')
}

}
