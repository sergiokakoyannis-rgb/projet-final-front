import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PersonnageService } from './Services/service-personnage';
import { PersonnageList } from './components/personnage-list/personnage-list';
import { FormPersonnage } from './components/form-personnage/form-personnage';
import { PersonnageDetail } from './components/personnage-detail/personnage-detail';
import { FormCompetence } from './components/form-competence/form-competence';

export const routes: Routes = [
    {path:'',redirectTo: 'home',pathMatch:'full'},                              /*Redirection par defaut quand l'utilisateur arrive sur notre API*/
    {path: 'home', component: Home},
    {path: 'personnage-list',component:PersonnageList},
    {path: 'form-personnage',component:FormPersonnage},
    {path:'form-personnage/:personnageId',component:FormPersonnage},            /*On a rajouté l'input que l'on a nomé personnageId pour le getById*/
    {path:'personnage-detail/:personnageId',component:PersonnageDetail},
    {path:'form-competence',component:FormCompetence},
    {path:'form-competence/:competenceId',component:FormCompetence}             /*GetById pour competence cette fois*/
];
