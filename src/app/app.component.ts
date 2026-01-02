import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router'; 
import { HeaderComponent } from './header/header.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{
  title = 'TasksProject';
  constructor(private authService : AuthService){

  }
  ngOnInit(): void {
    this.authService.autoLogin();
  }
}
