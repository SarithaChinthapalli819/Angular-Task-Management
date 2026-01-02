import { Component, OnDestroy, ViewChild } from '@angular/core'; 
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login', 
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnDestroy{
  isLoginClicked : boolean =false;
  constructor(private authService:AuthService,private router:Router){

  }
  @ViewChild('loginForm') loginForm : NgForm;
  onSubmit(loginForm){
    var email = loginForm.form.value.email;
    var password = loginForm.form.value.password;
    if(!this.isLoginClicked){
      this.authService.signup(email,password).subscribe((response:any)=>{
        this.router.navigate(['/dashboard'])
      },
      (error)=>{
        console.log(error)
      }
    );
    }
    else{
      this.authService.signin(email,password).subscribe((response:any)=>{
         this.router.navigate(['/dashboard'])
      },
    (error)=>{
      console.log(error)
    })
    }
  }
  ngOnDestroy(): void {
    this.loginForm.reset();
  }
}
