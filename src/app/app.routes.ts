import { Routes } from '@angular/router';


import { Home } from './home/home';
import { Group } from './group/group';
import { Participant } from './participant/participant';
import {CreateGroup} from './create-group/create-group';

export const routes: Routes = [

    {path:'', component: Home, title: 'Home'},
    {path:'group/:id', component: Group, title: 'Group'},
    {path:'create-group', component: CreateGroup, title: 'Create Group'},
    {path:'ver/:token', component: Participant, title: 'Ver Participante'}

];
