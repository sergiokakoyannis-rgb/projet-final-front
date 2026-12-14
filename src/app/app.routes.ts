import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PersonnageService } from './Services/service-personnage';
import { PersonnageList } from './components/personnage-list/personnage-list';
import { FormPersonnage } from './components/form-personnage/form-personnage';
import { PersonnageDetail } from './components/personnage-detail/personnage-detail';
import { FormCompetence } from './components/form-competence/form-competence';
import { AuthForm } from './auth/auth-form/auth-form';
import { authGuard } from './auth/auth-guard';
import { adminGuard } from './auth/admin-guard';

export const routes: Routes = [
    {path:'',redirectTo: 'home',pathMatch:'full'},                                                                               /*Redirection par defaut quand l'utilisateur arrive sur notre API*/
    {path: 'home', component: Home},
    {path: 'personnage-list',component:PersonnageList},
    {path: 'form-personnage',component:FormPersonnage,canActivate:[authGuard,adminGuard]},
    {path:'form-personnage/:personnageId',component:FormPersonnage,canActivate:[authGuard,adminGuard]},                          /*On a rajouté l'input que l'on a nomé personnageId pour le getById*/
    {path:'personnage-detail/:personnageId',component:PersonnageDetail},
    {path:'form-competence/ajouter/:personnageId',component:FormCompetence,canActivate:[authGuard,adminGuard]},                  // Création : récupère l'ID du personnage pour pouvoir revenir sur sa page avec Annuler (formulaire vide)
    {path:'form-competence/:competenceId/:personnageId',component:FormCompetence,canActivate:[authGuard,adminGuard]},            // Modification : récupère l'ID de la compétence pour la modifier et l'ID du personnage pour revenir sur sa page avec Annuler
    {path:'auth-form',component:AuthForm}
];
