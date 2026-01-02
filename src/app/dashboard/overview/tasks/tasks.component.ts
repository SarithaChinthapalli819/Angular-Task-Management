import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TasksService } from '../../../services/tasks.service'; 
import { Tasks } from '../../../models/tasks.model';

@Component({
  selector: 'app-tasks', 
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit{
  constructor(private tasksService : TasksService){

  }
  tasks : Tasks[] = [];
  isTasksFetched : boolean = false;
  isLoading : boolean = false;
  isEditClicked :boolean = false;
  
  @Output()
  emitEditClicked : EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input()
  set _isTasksFetched(data:any){
    this.isTasksFetched = data;
    this.getAllTasks();
  }
 
  ngOnInit() {
   this.getAllTasks();
  }

  getAllTasks(){
    this.isLoading = true;
     this.tasksService.getAllTasks().subscribe((response:any)=>{
       this.tasks = response; 
       this.isLoading = false;
    })
  }

  getTasksById(id:string){
       this.emitEditClicked.emit(true)
       this.tasksService.taskId.next(id);
  }

  deleteTask(id:string){
    this.tasksService.deleteTask(id).subscribe((response:any)=>{
      this.getAllTasks();
    })
  }
}
