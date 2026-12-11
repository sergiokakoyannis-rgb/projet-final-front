import { Competence } from './../Models/Competence';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({providedIn:'root'})

export class CompetenceService {

httpClient = inject(HttpClient)

baseUrl = environment.apiUrl + 'Competence'


GetAll(){
    return this.httpClient.get<Competence[]>(this.baseUrl)
}

GetById(CompetenceId:number){
    return this.httpClient.get<Competence>(`${this.baseUrl}/${CompetenceId}`)
}

Create(Competence:{nom:string,description:string,niveauRequis:number,categorie:string,nomHeros:string | null}){
    return this.httpClient.post<Competence>(this.baseUrl,Competence)
}

Update(CompetenceId:number,Competence:{nom:string,description:string,niveauRequis:number,categorie:string,nomHeros:string | null}){
    return this.httpClient.put<Competence>(`${this.baseUrl}/${CompetenceId}`,Competence)
}

Delete(CompetenceId:number){
    return this.httpClient.delete<Competence>(`${this.baseUrl}/${CompetenceId}`)
}
}
