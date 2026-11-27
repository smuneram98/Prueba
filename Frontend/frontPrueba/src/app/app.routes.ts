import { Routes } from '@angular/router';
import { UsuarioComponent } from './view/usuario/usuariocomponent';
import { Dashboard } from './view/dashboard/dashboard';

export const routes: Routes = [
    {path: 'home',component: UsuarioComponent},
    {path: 'dash',component: Dashboard},
    {path: '**', redirectTo: '/home'}
];
