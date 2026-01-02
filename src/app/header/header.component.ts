import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterOutlet,RouterLinkActive,RouterModule,CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit,OnDestroy{
  constructor(private authService:AuthService){

  }
  isLoggedin : boolean = false;
  private userSubject: Subscription;
  
  ngOnInit(): void {
    this.userSubject = this.authService.user.subscribe((response:any)=>{ 
      console.log('in')
        if(response){
          this.isLoggedin = true;
        }
        else {
          this.isLoggedin = false;
        }
    })
  }
  onLogout(){
    this.authService.logout();
  }
  ngOnDestroy(): void {
    this.userSubject.unsubscribe();
  }
}
