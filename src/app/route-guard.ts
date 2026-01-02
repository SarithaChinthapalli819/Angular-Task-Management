import { inject } from "@angular/core";
import { Router } from "@angular/router";

export const CanActivate = ()=>{
    var user = localStorage.getItem('user'); 
    const router =inject(Router); 
    if(user !=null){
        return true;
    }
    else{
        router.navigate(['/login'])
        return false;
    }
}

export const canActivateChild = ()=>{
    CanActivate();
}