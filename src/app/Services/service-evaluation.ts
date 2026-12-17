import { Evaluation } from './../Models/Evaluation';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({providedIn: 'root'})

export class EvaluationService {

    HttpClient = inject(HttpClient)

    baseUrl = environment.apiUrl + 'Evaluation'


 
    GetVotes(personnageId:number){
        return this.HttpClient.get<Evaluation>(`${this.baseUrl}/${personnageId}`)
    }



    UpVote(personnageId:number){
        return this.HttpClient.post<Evaluation>(`${this.baseUrl}/${personnageId}/upvote`,null)
    }


    
    DownVote(personnageId:number){
        return this.HttpClient.post<Evaluation>(`${this.baseUrl}/${personnageId}/downvote`,null)
    }

}
