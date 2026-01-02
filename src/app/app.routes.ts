import { Routes } from '@angular/router';  
import { CanActivate, canActivateChild } from './route-guard';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'dashboard',canActivateChild:[CanActivate],loadChildren:()=>import('./dashboard/dashboard.module').then(mod => mod.DashboardModule)}, 
    {path:'login',loadChildren : ()=>import('./login/auth.module').then(mod=> mod.AuthModule)}
];
