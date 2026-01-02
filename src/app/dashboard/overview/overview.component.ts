import { Component, OnInit } from '@angular/core';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-overview',
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent implements OnInit{

  constructor(private tasksService : TasksService){

  }
  ngOnInit() {
     this.tasksService.iscreateTask.subscribe((response:any)=>{
      this.iscreateTask = response;
     })
  }
  iscreateTask : boolean = false;
  isTasksFetched : boolean = false;

  createTask(){
    this.iscreateTask = true; 
  }
  closePopup(event: boolean){
    this.iscreateTask = event; 
    this.isTasksFetched = !this.isTasksFetched;
  }
  emitEditClicked(event){
    this.iscreateTask = !this.iscreateTask;
  }

  clearTasks(){
    this.tasksService.deleteAllTask().subscribe((response:any)=>{
      this.isTasksFetched = !this.isTasksFetched;
    });
  }
   
}

