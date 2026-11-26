import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PersonnageService } from './Services/service-personnage';
import { PersonnageList } from './components/personnage-list/personnage-list';

export const routes: Routes = [
    {path:'',redirectTo: 'home',pathMatch:'full'},      /*Redirection par defaut quand l'utilisateur arrive sur notre API*/
    {path: 'home', component: Home},
    {path: 'personnage-list',component:PersonnageList}
];
