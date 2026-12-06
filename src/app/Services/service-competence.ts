import { Personnage } from './../Models/Personnage';
import { Competence } from './../Models/Competence';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({providedIn:'root'})

export class CompetenceService {

httpClient = inject(HttpClient)


GetAll(){
    return this.httpClient.get<Competence[]>('https://localhost:7204/api/Competence')
}

GetById(CompetenceId:number){
    return this.httpClient.get<Competence>(`https://localhost:7204/api/Competence/${CompetenceId}`)
}

Create(Competence:{nom:string,description:string,niveauRequis:number,categorie:string,nomHeros:string | null}){
    return this.httpClient.post<Competence>('https://localhost:7204/api/Competence',Competence)
}

Update(CompetenceId:number,Competence:{nom:string,description:string,niveauRequis:number,categorie:string,nomHeros:string | null}){
    return this.httpClient.put<Competence>(`https://localhost:7204/api/Competence/${CompetenceId}`,Competence)
}

Delete(CompetenceId:number){
    return this.httpClient.delete<Competence>(`https://localhost:7204/api/Competence/${CompetenceId}`)
}
}
